// Redstone left in sunlight turns to glowstone, and glowstone left in the dark fades back to redstone
// (cube-tweaks), so the Philosopher's Stone doesn't need a trip to the Nether, and the Nether's
// glowstone gives plenty of redstone before Oritech's Deep Drill. Each takes a minute of lying on the
// ground: under open sky in the day (glass lets it through), or where no light reaches at all.
//
// Six redstone make a glowstone dust on average, and a glowstone dust six redstone, so it keeps their
// EMC (6 × 64 = 384) both ways. It's slow next to the Nether, which stays the bulk source.

const LIGHT_TICKS = 1200
const REDSTONE_PER_GLOWSTONE = 6

ServerEvents.generateData('after_mods', event => {
  event.json('cube_tweaks:data_maps/item/sunlight', {
    values: {
      'minecraft:redstone': { result: 'minecraft:glowstone_dust', chance: 1 / REDSTONE_PER_GLOWSTONE, ticks: LIGHT_TICKS },
    },
  })
  event.json('cube_tweaks:data_maps/item/darkness', {
    values: {
      'minecraft:glowstone_dust': { result: 'minecraft:redstone', count: REDSTONE_PER_GLOWSTONE, ticks: LIGHT_TICKS },
    },
  })
})
