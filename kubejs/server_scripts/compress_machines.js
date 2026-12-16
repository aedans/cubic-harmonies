// Modular Machinery Reborn machines that compress and decompress Compress's blocks several
// levels at once, since stacks of 9 keep a crafting grid to one level.
//
// The Compressor and Decompressor move two levels: 81 blocks and one block two levels up. A
// Reinforced bus holds 9 stacks, exactly 81 items.
//
// The Large Compressor and Large Decompressor move four levels: 6,561 blocks and one block four levels
// up, so octuple compressed to quadruple to the block takes two runs. 6,561 items are 729
// stacks; 23 Ludicrous buses of 32 slots hold 736. They fill a 3x3x3 cube around the
// controller, its input or output bus and its energy hatch.
//
// Every machine runs at 40 FE/t. A run replaces 3x3 crafts: 10 for two levels (9 of the
// lower level, then 1), 820 for four. A Basic Auto Crafting Table spends 245 FE on each
// compressing craft (200 crafting, 5 per item pulled) and 205 FE on each decompressing one.
// The Compressor and Decompressor spend 40 FE a craft, 6.1 and 5.1 times less, and the large
// machines are that much cheaper again:
//
//                      FE a craft   Two levels         Four levels
//   Basic Auto Table   245 / 205    2,450 / 2,050 FE   200,900 / 168,100 FE
//   (De)Compressor     40           400 FE, 10 ticks   32,800 FE, 820 ticks
//   Large Compressor   6.5                             5,360 FE, 134 ticks
//   Large Decompressor 7.8                             6,400 FE, 160 ticks
//
// A table takes about 29 ticks a craft, so even the small machines are about 29 times as fast
// as one table.
//
// Compress names its items compress:<namespace>/<path>/<level>, levels 1 to 8; level 0 is
// the source block itself. ultracube-tweaks fixes two MMR bugs these need: MmrMergedBusesMixin
// counts all of a machine's buses together, and MmrItemOutputMixin fills output slots up to the
// stack size of 9.

const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

const MAX_LEVEL = 8
const FE_PER_TICK = 40

const MMR = 'modular_machinery_reborn'
const ENERGY_HATCHES = ['tiny', 'small', 'normal', 'reinforced', 'big', 'huge', 'ludicrous', 'ultimate']
  .map(size => `${MMR}:energyinputhatch_${size}`)
const SIZES_FROM_REINFORCED = ['reinforced', 'big', 'huge', 'ludicrous']
const ALL_SIZES = ['tiny', 'small', 'normal'].concat(SIZES_FROM_REINFORCED)
const buses = (kind, sizes) => sizes.map(size => `${MMR}:${kind}bus_${size}`)

// FE a Basic Auto Crafting Table spends on a 3x3 craft, from config/extendedcrafting-common.toml:
// 10 FE/t for 20 ticks, plus 5 FE per item pulled
const tableFePerCraft = compress => 10 * 20 + 5 * (compress ? 9 : 1)
const SMALL_FE_PER_CRAFT = 40

// levels: how many levels one run moves. compress: whether many blocks go in, or come out.
// color: the tint MMR gives the formed structure, as #AARRGGBB (6 digits fall back to its
// orange). Compressors are blue and decompressors amber; the large ones are deeper.
const MACHINES = [
  { id: 'ultracube:compressor', name: 'Compressor', levels: 2, compress: true, color: '#FF5B8FD9' },
  { id: 'ultracube:decompressor', name: 'Decompressor', levels: 2, compress: false, color: '#FFE0A040' },
  { id: 'ultracube:large_compressor', name: 'Large Compressor', levels: 4, compress: true, color: '#FF2A4BA8' },
  { id: 'ultracube:large_decompressor', name: 'Large Decompressor', levels: 4, compress: false, color: '#FFA8601C' },
]

const itemsPerRun = machine => Math.pow(9, machine.levels)
// 3x3 crafts a run replaces, one per level: 1 + 9 + 81 + ...
const craftsPerRun = machine => (itemsPerRun(machine) - 1) / 8
// The large machines beat the small ones by the same factor the small ones beat a table
const fePerCraft = machine => machine.levels === 2
  ? SMALL_FE_PER_CRAFT
  : SMALL_FE_PER_CRAFT * SMALL_FE_PER_CRAFT / tableFePerCraft(machine.compress)
const ticksPerRun = machine => Math.round(craftsPerRun(machine) * fePerCraft(machine) / FE_PER_TICK)

const formatFe = amount => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

// A wall of casing around the controller. The many-blocks side takes a Reinforced bus or
// bigger, enough for 81 items.
const twoLevelStructure = machine => MMRStructureBuilder.create()
  .pattern([
    ['ccc'],
    ['imo'],
    ['cec'],
  ])
  .keys({
    c: [`${MMR}:casing_plain`, `${MMR}:casing_reinforced`],
    i: buses('input', machine.compress ? SIZES_FROM_REINFORCED : ALL_SIZES),
    o: buses('output', machine.compress ? ALL_SIZES : SIZES_FROM_REINFORCED),
    e: ENERGY_HATCHES,
  })

// A 3x3x3 cube, bottom layer first: 23 Ludicrous buses on the many-blocks side, any bus on the
// other, and the controller and energy hatch. The middle can be any block.
const fourLevelStructure = machine => MMRStructureBuilder.create()
  .pattern([
    ['LLL', 'LLL', 'LLL'],
    ['LmL', 'L L', 'LbL'],
    ['LLL', 'LeL', 'LLL'],
  ])
  .keys({
    L: machine.compress ? `${MMR}:inputbus_ludicrous` : `${MMR}:outputbus_ludicrous`,
    b: buses(machine.compress ? 'output' : 'input', ALL_SIZES),
    e: ENERGY_HATCHES,
  })

MMREvents.machines(event => {
  MACHINES.forEach(machine => {
    event.create(machine.id)
      .name(machine.name)
      .color(machine.color)
      .structure(machine.levels === 2 ? twoLevelStructure(machine) : fourLevelStructure(machine))
  })
})

// MMR keeps these in a map that refuses two machines with the same lines, so each starts with
// what one run does.
const runText = machine => {
  const many = formatFe(itemsPerRun(machine))
  const levels = machine.levels === 2 ? 'two' : 'four'
  return machine.compress
    ? `Compresses ${many} blocks into one, ${levels} levels up`
    : `Decompresses one block into ${many}, ${levels} levels down`
}

MMREvents.extraTooltips(event => {
  MACHINES.forEach(machine => {
    event.create(machine.id, 'item')
      .add(Text.gray(runText(machine)))
      .add(Text.gray(`Uses ${FE_PER_TICK} FE/t while running, ${formatFe(ticksPerRun(machine) * FE_PER_TICK)} FE per run`))
  })
})

// Every source with compressed versions, as "namespace:path"
const compressedSources = () => {
  const sources = {}
  BuiltInRegistries.ITEM.keySet().forEach(id => {
    if (String(id.getNamespace()) !== 'compress') return
    const match = String(id.getPath()).match(/^([^/]+)\/(.+)\/(\d+)$/)
    if (match != null) sources[`${match[1]}:${match[2]}`] = true
  })
  return Object.keys(sources).sort()
}

const itemAt = (source, level) => {
  if (level === 0) return source
  return `compress:${source.replace(':', '/')}/${level}`
}

const controller = machine => `${MMR}:controller[${MMR}:machine="${machine.id}"]`

ServerEvents.recipes(event => {
  const sources = compressedSources()
  MACHINES.forEach(machine => {
    const many = itemsPerRun(machine)
    const name = machine.id.split(':')[1]
    sources.forEach(source => {
      for (let level = 0; level + machine.levels <= MAX_LEVEL; level++) {
        // Rhino keeps a `const` declared in a loop body at its first value, so these use `let`.
        let low = `${many}x ${itemAt(source, level)}`
        let high = `1x ${itemAt(source, level + machine.levels)}`
        event.recipes.modular_machinery_reborn.machine_recipe(machine.id, ticksPerRun(machine))
          .requireEnergyPerTick(FE_PER_TICK)
          .requireItem(machine.compress ? low : high)
          .produceItem(machine.compress ? high : low)
          .id(`kubejs:${name}/${source.replace(':', '/')}/${level}`)
      }
    })
  })
  console.info(`[compress machines] ${sources.length} sources`)

  // Buses: MMR only gives recipes up to Small. The two-level machines need a Reinforced bus,
  // the four-level ones 23 Ludicrous buses.
  const KINDS = ['input', 'output']
  KINDS.forEach(kind => {
    event.shaped(`${MMR}:${kind}bus_reinforced`, [' h ', 'mbm', 'cmc'], {
      h: 'minecraft:hopper',
      m: `${MMR}:casing_reinforced`,
      b: `${MMR}:${kind}bus_small`,
      c: 'minecraft:chest',
    }).id(`kubejs:mmr/${kind}bus_reinforced`)
    event.shaped(`${MMR}:${kind}bus_ludicrous`, ['cmc', 'mbm', 'cmc'], {
      m: `${MMR}:casing_reinforced`,
      b: `${MMR}:${kind}bus_reinforced`,
      c: 'minecraft:chest',
    }).id(`kubejs:mmr/${kind}bus_ludicrous`)
  })

  // Controllers: pistons push blocks together, sticky pistons pull them apart. The
  // four-level machines take the Ultimate Auto Crafting Table that compressed two levels
  // before them.
  MACHINES.forEach(machine => {
    const piston = machine.compress ? 'minecraft:piston' : 'minecraft:sticky_piston'
    const name = machine.id.split(':')[1]
    if (machine.levels === 2) {
      event.shaped(controller(machine), ['mpm', 'cac', 'mpm'], {
        m: `${MMR}:modularium`,
        p: piston,
        c: `${MMR}:casing_plain`,
        a: 'extendedcrafting:basic_auto_table',
      }).id(`kubejs:mmr/${name}`)
    } else {
      event.shaped(controller(machine), ['rur', 'pmp', 'rrr'], {
        r: `${MMR}:casing_reinforced`,
        u: 'extendedcrafting:ultimate_auto_table',
        p: piston,
        m: `${MMR}:modularium`,
      }).id(`kubejs:mmr/${name}`)
    }
  })
})
