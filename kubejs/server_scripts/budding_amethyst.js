// Budding Amethyst crafts, so nobody has to find a geode. The Enderic Laser grows it, 128 FE a random tick, and turns its
// clusters into Fluxite. Oritech's recipe took an Overcharged Crystal, which is made with Fluxite, so the first one
// had to be found. It takes what the laser does, amethyst and ender pearls, and the Assembler takes a quarter
// of the pearls. The first amethyst comes from piglins' jewelry (nether_jewelry.js).
// Tier 4 Goo turns it into a Budding Time Crystal, which the laser grows too.

ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:assembler/amethystbud' })
  event.shaped('minecraft:budding_amethyst', [' P ', 'PAP', ' P '], {
    P: 'kubejs:ender_pearl_block',
    A: 'minecraft:amethyst_block',
  }).id('cube:crafting/budding_amethyst')
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ item: 'kubejs:ender_pearl_block' }, { item: 'minecraft:amethyst_block' }],
    results: [{ id: 'minecraft:budding_amethyst', count: 1 }],
    time: 160,
  }).id('cube:assembler/budding_amethyst')
})
