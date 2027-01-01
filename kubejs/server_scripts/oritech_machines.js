// Oritech's machines that unlock a tier or multiply what a line makes take bulk materials, in place
// of Oritech's handful of motors and ingots. By hand, each is a gate that mixes what the tools before
// it can automate. Players build several, so the Assembler makes each from a couple of materials, to
// decide what to automate for more of them:
//   - Deep Drill: Wooden Ties and steel around a Pulverizer, so its farm is trees. It comes before anything that takes bulk
//     ore, which it's there to mine, so its bulk is wood: 2,916 ties, about 4,250 logs and 16 hours of a Coke Oven. Copies
//     take a quarter of the ties.
//   - Foundry: Ferricore from goo, steel from the Blast Furnace, Electrum (Blazegold, so Tier 2
//     Goo), and hay, since a Blazegold Hoe's soil is what makes wheat worth farming. Copies take Ferricore and steel.
//   - Centrifuge: steel and bronze, whose tin comes from pulverizing gold. Copies take the same.
//   - Assembler: tin, zinc, nickel, redstone and Ferricore, and no alloys, so it's level with the Foundry and
//     doesn't need one: a player picks cheap parts or cheap alloys first. Copies take tin and zinc, which it
//     also makes batteries from, and a Basic Auto Table.
//   - Enderic Laser: amethyst and ender pearls. It carries FE to a Deep Drill away from The Cube, so
//     it comes before the Assembler, without its Enderic Lens.
//   - Atomic Forge (in the Advanced Table): Electrum and Processing Units from the Assembler.
// The Pulverizer keeps Oritech's recipe, since it's the only source of tin and zinc. Level 1 of a
// compressed block is 81 ingots, and level 2 is 729. Each recipe's are all one level, since the levels look alike.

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
    pattern: ['TST', 'IPI', 'TIT'],
    key: {
      T: 'compress:kubejs/wooden_tie_block/2',
      I: '#c:ingots/steel',
      S: 'oritech:steel_block',
      P: 'oritech:pulverizer_block',
    },
    assembler: ['oritech:pulverizer_block', 'compress:kubejs/wooden_tie_block/2', 'oritech:steel_block'],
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
    pattern: ['SSS', 'EFE', 'SHS'],
    key: {
      S: 'oritech:steel_block',
      E: 'oritech:electrum_block',
      F: 'compress:justdirethings/ferricore_block/2',
      H: 'compress:minecraft/hay_block/2',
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
    pattern: ['CRC', 'TFT', 'ZNB'],
    key: {
      C: '#c:ingots/copper',
      R: 'compress:minecraft/redstone_block/1',
      T: 'extendedcrafting:basic_auto_table',
      F: 'compress:justdirethings/ferricore_block/1',
      Z: 'compress:railcraft/zinc_block/1',
      N: 'compress:oritech/nickel_block/1',
      B: 'compress:railcraft/tin_block/1',
    },
    assembler: ['railcraft:tin_block', 'railcraft:zinc_block', 'extendedcrafting:basic_auto_table'],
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

// Platinum comes from Rejuvenation Catalysts, not a drill (rejuvenation_catalyst.js). Boulders have some of its ore but no longer its
// node (data/oritech/worldgen/configured_feature/resource_node_rare.json). Worlds made before that may still have one,
// which the drill ignores without the tag.
const PLATINUM_NODE = 'oritech:resource_node_platinum'
ServerEvents.tags('block', event => event.removeAllTagsFrom(PLATINUM_NODE))

ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:deepdrill/platinum' })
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
    }).id(`cube:assembler/${name}`)
  })
})
