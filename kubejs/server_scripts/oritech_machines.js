// Oritech's machines that unlock a tier or multiply what a line makes take bulk materials, in place
// of Oritech's handful of motors and ingots. By hand, each is a gate that mixes what the tools before
// it can automate. Players build several, so the Assembler makes each from a couple of materials, to
// decide what to automate for more of them:
//   - Deep Drill: Ferricore and steel around a Pulverizer. It comes before anything that takes bulk
//     ore, which it's there to mine, so it has only level-1 Ferricore (about 210 iron).
//   - Foundry: Ferricore from goo, steel from the Blast Furnace, and Electrum (Blazegold, so Tier 2
//     Goo). Copies take Ferricore and steel.
//   - Centrifuge: steel and bronze, whose tin comes from pulverizing gold. Copies take the same.
//   - Assembler: Redstone Ingots, which the Foundry makes from a quarter of the Ferricore, and
//     Adamant. Copies take Redstone Ingots and a Basic Auto Table.
//   - Enderic Laser: amethyst and ender pearls. It carries FE to a Deep Drill away from The Cube, so
//     it comes before the Assembler, without its Enderic Lens.
//   - Atomic Forge (in the Advanced Table): Electrum and Processing Units from the Assembler.
// The Pulverizer keeps Oritech's recipe, since it's the only source of tin and zinc. Level 1 of a
// compressed block is 81 ingots, and level 2 is 729.

const PLATING = '#oritech:plating'
const machineIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const machineTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = machineIngredient(key[symbol]) })
  return ingredients
}

// Each machine: Oritech's recipes it replaces, its own (in Extended Crafting's table of `tier`, or a
// crafting table without one), and the Assembler's ingredients
const ORITECH_MACHINES = [
  {
    id: 'oritech:deep_drill_block',
    replaces: ['oritech:crafting/deepdrill'],
    pattern: ['ISI', 'IPI', 'IFI'],
    key: {
      I: '#c:ingots/steel',
      S: 'oritech:steel_block',
      P: 'oritech:pulverizer_block',
      F: 'compress:justdirethings/ferricore_block/1',
    },
    assembler: ['oritech:pulverizer_block', 'justdirethings:ferricore_block', 'oritech:steel_block'],
  },
  {
    id: 'oritech:laser_arm_block',
    replaces: ['oritech:crafting/laserarm'],
    pattern: ['APA', 'PMP', 'APA'],
    key: {
      A: 'minecraft:amethyst_block',
      P: 'kubejs:ender_pearl_block',
      M: 'oritech:motor',
    },
    assembler: ['minecraft:amethyst_block', 'kubejs:ender_pearl_block', 'oritech:motor'],
  },
  {
    id: 'oritech:foundry_block',
    replaces: ['oritech:crafting/foundry'],
    pattern: ['CSC', 'EFE', 'CBC'],
    key: {
      C: '#c:ingots/copper',
      S: 'compress:oritech/steel_block/1',
      E: 'oritech:electrum_block',
      F: 'compress:justdirethings/ferricore_block/2',
      B: 'minecraft:cauldron',
    },
    assembler: ['compress:justdirethings/ferricore_block/1', 'oritech:steel_block'],
  },
  {
    id: 'oritech:centrifuge_block',
    replaces: ['oritech:crafting/centrifuge', 'oritech:crafting/centrifugealt'],
    pattern: ['GGG', 'ISI', 'IBI'],
    key: {
      G: 'minecraft:glass_bottle',
      I: '#c:ingots/steel',
      S: 'compress:oritech/steel_block/1',
      B: 'compress:railcraft/bronze_block/1',
    },
    assembler: ['oritech:steel_block', 'railcraft:bronze_block'],
  },
  {
    id: 'oritech:assembler_block',
    replaces: ['oritech:crafting/assembler', 'oritech:crafting/assembleralt'],
    pattern: ['CRC', 'TAT', 'CCC'],
    key: {
      C: '#c:ingots/copper',
      R: 'compress:extendedcrafting/redstone_ingot_block/2',
      T: 'extendedcrafting:basic_auto_table',
      A: 'oritech:adamant_ingot',
    },
    assembler: ['compress:extendedcrafting/redstone_ingot_block/1', 'extendedcrafting:basic_auto_table'],
  },
  {
    id: 'oritech:atomic_forge_block',
    replaces: ['oritech:crafting/atomicforge'],
    tier: 2,
    pattern: ['BPCPB', 'PFDFP', 'LPEPL', 'PFLFP', 'BPCPB'],
    key: {
      B: PLATING,
      P: 'oritech:processing_unit',
      C: 'oritech:enderic_compound',
      F: 'oritech:flux_gate',
      D: 'oritech:duratium_ingot',
      L: '#c:plates/plastic',
      E: 'compress:oritech/electrum_block/1',
    },
    assembler: ['oritech:electrum_block', 'oritech:duratium_ingot', 'oritech:flux_gate', 'oritech:enderic_compound'],
  },
]
const MACHINE_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  ORITECH_MACHINES.forEach(machine => {
    const name = machine.id.split(':')[1]
    const recipeId = machine.replaces[0]
    machine.replaces.forEach(id => event.remove({ id: id }))
    if (machine.tier) {
      event.custom({
        type: 'extendedcrafting:shaped_table',
        tier: machine.tier,
        pattern: machine.pattern,
        key: machineTableKey(machine.key),
        result: { id: machine.id },
      }).id(recipeId)
    } else {
      event.shaped(machine.id, machine.pattern, machine.key).id(recipeId)
    }
    event.custom({
      type: 'oritech:assembler',
      ingredients: machine.assembler.map(machineIngredient),
      results: [{ id: machine.id, count: 1 }],
      time: MACHINE_ASSEMBLER_TICKS,
    }).id(`ultracube:assembler/${name}`)
  })
})
