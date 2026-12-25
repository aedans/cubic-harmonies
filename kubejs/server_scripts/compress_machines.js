// Modular Machinery Reborn machines that compress and decompress Compress's blocks four levels at
// once. The Compressor is the only way to levels 7 and 8, and the Decompressor the only way down
// from 6 to 8, since a table can't hand out more than a stack of 9. Both are made in the Ultimate
// Table, after every table tier (compress_tiers.js).
//
// The Compressor turns 6,561 blocks into one four levels up. The Decompressor turns one block
// into 6,561 four levels down, or, below level 4, into its source blocks: 9, 81 or 729.
// 6,561 items are 729 stacks; 23 Ludicrous buses of 32 slots hold 736. They fill a 3x3x3 cube
// around the controller, its input or output bus and its energy hatch.
//
// Both run at 40 FE/t. A four-level run replaces 820 3x3 crafts (1 + 9 + 81 + 729). A Basic Auto
// Crafting Table spends 245 FE on each compressing craft (200 crafting, 5 per item pulled) and
// 205 FE on each decompressing one; the higher tables cost more, up to 845 FE a craft on the
// Ultimate. The machines spend (40 / that)² of it, about 37 and 26 times less:
//
//                      FE a craft   Four levels
//   Basic Auto Table   245 / 205    200,900 / 168,100 FE
//   Compressor         6.5          5,360 FE, 134 ticks
//   Decompressor       7.8          6,400 FE, 160 ticks
//
// A table takes about 29 ticks a craft, so a machine is about 180 times as fast as one table.
//
// Compress names its items compress:<namespace>/<path>/<level>, levels 1 to 8; level 0 is
// the source block itself. cube-tweaks fixes two MMR bugs these need: MmrMergedBusesMixin
// counts all of a machine's buses together, and MmrItemOutputMixin fills output slots up to the
// stack size of 9.

const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

const MAX_LEVEL = 8
const LEVELS_PER_RUN = 4
const FE_PER_TICK = 40

const MMR = 'modular_machinery_reborn'
const ENERGY_HATCHES = ['tiny', 'small', 'normal', 'reinforced', 'big', 'huge', 'ludicrous', 'ultimate']
  .map(size => `${MMR}:energyinputhatch_${size}`)
const ALL_SIZES = ['tiny', 'small', 'normal', 'reinforced', 'big', 'huge', 'ludicrous']
const buses = (kind, sizes) => sizes.map(size => `${MMR}:${kind}bus_${size}`)

// FE a Basic Auto Crafting Table spends on a 3x3 craft, from config/extendedcrafting-common.toml:
// 10 FE/t for 20 ticks, plus 5 FE per item pulled
const tableFePerCraft = compress => 10 * 20 + 5 * (compress ? 9 : 1)
const fePerCraft = compress => FE_PER_TICK * FE_PER_TICK / tableFePerCraft(compress)

// compress: whether many blocks go in, or come out. color: the tint MMR gives the formed
// structure, as #AARRGGBB (6 digits fall back to its orange). The compressor is blue and the
// decompressor amber.
const MACHINES = [
  { id: 'cube:compressor', name: 'Compressor', compress: true, color: '#FF2A4BA8' },
  { id: 'cube:decompressor', name: 'Decompressor', compress: false, color: '#FFA8601C' },
]

// 3x3 crafts a run over `levels` levels replaces, one per level: 1 + 9 + 81 + ...
const craftsFor = levels => (Math.pow(9, levels) - 1) / 8
const ticksFor = (machine, levels) =>
  Math.max(1, Math.round(craftsFor(levels) * fePerCraft(machine.compress) / FE_PER_TICK))

// Where JEI draws each part of a recipe. MMR puts everything at (0, 0) on a 256x256 page unless
// told otherwise, so the items cover the energy bar. The bar is 16x52, item slots 16x16 and the
// arrow 22x16; each gets a pixel of border.
const JEI = {
  width: 96,
  height: 54,
  energy: { x: 0, y: 0 },
  input: { x: 24, y: 18 },
  progress: { x: 48, y: 18 },
  output: { x: 76, y: 18 },
}

const formatFe = amount => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

// A 3x3x3 cube, bottom layer first: 23 Ludicrous buses on the many-blocks side, any bus on the
// other, and the controller and energy hatch. The middle can be any block.
const structure = machine => MMRStructureBuilder.create()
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
      .structure(structure(machine))
  })
})

// MMR keeps these in a map that refuses two machines with the same lines, so each starts with
// what one run does.
const runText = machine => machine.compress
  ? 'Compresses 6,561 blocks into one, four levels up'
  : 'Decompresses one block into 6,561, four levels down, or into its source blocks'

MMREvents.extraTooltips(event => {
  MACHINES.forEach(machine => {
    event.create(machine.id, 'item')
      .add(Text.gray(runText(machine)))
      .add(Text.gray(`Uses ${FE_PER_TICK} FE/t while running, ${formatFe(ticksFor(machine, LEVELS_PER_RUN) * FE_PER_TICK)} FE per four-level run`))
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

// The data component that makes an MMR controller one machine
const controllerComponents = machine => {
  const components = {}
  components[`${MMR}:machine`] = machine.id
  return components
}

const itemAt = (source, level) => {
  if (level === 0) return source
  return `compress:${source.replace(':', '/')}/${level}`
}

// The runs a machine does, as the level of the many blocks and how many levels it moves: four up
// from every level that has room, and four down, or down to the source below level 4
const runsFor = machine => {
  const runs = []
  if (machine.compress) {
    for (let low = 0; low + LEVELS_PER_RUN <= MAX_LEVEL; low++) runs.push({ low: low, levels: LEVELS_PER_RUN })
  } else {
    for (let high = 1; high <= MAX_LEVEL; high++) {
      runs.push({ low: Math.max(0, high - LEVELS_PER_RUN), levels: Math.min(high, LEVELS_PER_RUN) })
    }
  }
  return runs
}

ServerEvents.recipes(event => {
  const sources = compressedSources()
  MACHINES.forEach(machine => {
    const name = machine.id.split(':')[1]
    const runs = runsFor(machine)
    sources.forEach(source => {
      runs.forEach(run => {
        const low = `${Math.pow(9, run.levels)}x ${itemAt(source, run.low)}`
        const high = `1x ${itemAt(source, run.low + run.levels)}`
        event.recipes.modular_machinery_reborn.machine_recipe(machine.id, ticksFor(machine, run.levels))
          .width(JEI.width)
          .height(JEI.height)
          .progressData(ProgressData.create().x(JEI.progress.x).y(JEI.progress.y))
          .requireEnergyPerTick(FE_PER_TICK, JEI.energy.x, JEI.energy.y)
          .requireItem(machine.compress ? low : high, JEI.input.x, JEI.input.y)
          .produceItem(machine.compress ? high : low, JEI.output.x, JEI.output.y)
          .id(`kubejs:${name}/${source.replace(':', '/')}/${run.low + (machine.compress ? 0 : run.levels)}`)
      })
    })
  })
  console.info(`[compress machines] ${sources.length} sources`)

  // Buses: MMR only gives recipes up to Small. The machines need 23 Ludicrous buses, made from
  // Reinforced ones.
  const KINDS = ['input', 'output']
  KINDS.forEach(kind => {
    event.shaped(`${MMR}:${kind}bus_reinforced`, [' h ', 'mbm', 'cmc'], {
      h: '#classicpipes:pipes/item',
      m: `${MMR}:casing_reinforced`,
      b: `${MMR}:${kind}bus_small`,
      c: 'sophisticatedstorage:chest',
    }).id(`kubejs:mmr/${kind}bus_reinforced`)
    event.shaped(`${MMR}:${kind}bus_ludicrous`, ['cmc', 'mbm', 'cmc'], {
      m: `${MMR}:casing_reinforced`,
      b: `${MMR}:${kind}bus_reinforced`,
      c: 'sophisticatedstorage:chest',
    }).id(`kubejs:mmr/${kind}bus_ludicrous`)
  })

  // Controllers: the crafting table recipe they had before the table tiers, three times as big
  // in the Ultimate Table, each cell nine of its item. They're built around Ultimate Auto
  // Crafting Tables, which they replace. Pistons push blocks together, sticky pistons pull them
  // apart.
  const scaleThreeTimes = rows => {
    const scaled = []
    rows.forEach(row => {
      const wide = row.split('').map(cell => cell + cell + cell).join('')
      scaled.push(wide, wide, wide)
    })
    return scaled
  }
  MACHINES.forEach(machine => {
    const name = machine.id.split(':')[1]
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: 4,
      pattern: scaleThreeTimes(['rur', 'pmp', 'rrr']),
      key: {
        r: { item: `${MMR}:casing_reinforced` },
        u: { item: 'extendedcrafting:ultimate_auto_table' },
        p: { item: machine.compress ? 'minecraft:piston' : 'minecraft:sticky_piston' },
        m: { item: `${MMR}:modularium` },
      },
      result: { id: `${MMR}:controller`, components: controllerComponents(machine) },
    }).id(`kubejs:mmr/${name}`)
  })
})
