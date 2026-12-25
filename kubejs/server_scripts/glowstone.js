// A gold ingot and 3 redstone craft into 3 glowstone dust, so the Philosopher's Stone doesn't need
// a trip to the Nether. Both come from Oritech's "other" boulders. It loses EMC (2,240 in, 1,152
// out), so the Nether stays the bulk source.
//
// The other way, a copper ingot and 3 glowstone dust craft into 18 redstone, as 2 blocks since a
// stack only holds 9: the glowstone's worth in EMC, losing the copper (1,280 in, 1,152 out). So the
// Nether's glowstone gives plenty of redstone before Oritech's Deep Drill.

ServerEvents.recipes(event => {
  event.shapeless('3x minecraft:glowstone_dust', [
    'minecraft:gold_ingot', 'minecraft:redstone', 'minecraft:redstone', 'minecraft:redstone',
  ])
  event.shapeless('2x minecraft:redstone_block', [
    'minecraft:copper_ingot', 'minecraft:glowstone_dust', 'minecraft:glowstone_dust', 'minecraft:glowstone_dust',
  ]).id('cube:redstone_from_glowstone')
})
