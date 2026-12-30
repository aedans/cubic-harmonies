// Budding Amethyst crafts, so nobody has to find a geode. The Enderic Laser grows it, 128 FE a random tick, and turns its
// clusters into Fluxite. Oritech's recipe took an Overcharged Crystal, which is made with Fluxite, so the first one
// had to be found. It takes what the laser does, amethyst and ender pearls, and the Assembler takes a quarter
// of the pearls.
//
// The first shards come from a diamond, lapis and the Philosopher's Stone, and the condenser can copy those. The lapis is there
// because the stone turns a diamond alone into gold. A diamond is 32 iron, so that's about 800 FE a shard from an extractor,
// and the laser still grows them for less.
//
// Tier 4 Goo turns it into a Budding Time Crystal, which the laser grows too.

ServerEvents.recipes(event => {
  event.shapeless('2x minecraft:amethyst_shard', ['projecte:philosophers_stone', '#c:gems/diamond', '#c:gems/lapis']).id('cube:crafting/amethyst_from_diamond')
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
