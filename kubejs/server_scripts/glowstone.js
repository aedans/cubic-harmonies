// A gold ingot and 3 redstone craft into 3 glowstone dust, so the Philosopher's Stone doesn't need
// a trip to the Nether. Both come from Oritech's "other" boulders. It loses EMC (2,240 in, 1,152
// out), so the Nether stays the bulk source.
//
// A glowstone dust crafts into 6 redstone, its worth in EMC, so the Nether's glowstone gives plenty
// of redstone before Oritech's Deep Drill.

ServerEvents.recipes(event => {
  event.shapeless('3x minecraft:glowstone_dust', [
    'minecraft:gold_ingot', 'minecraft:redstone', 'minecraft:redstone', 'minecraft:redstone',
  ])
  event.shapeless('6x minecraft:redstone', ['minecraft:glowstone_dust']).id('ultracube:redstone_from_glowstone')
})
