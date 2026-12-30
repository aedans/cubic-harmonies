// Recipes for the Quadrupole Coil and Resonator, and for the two components crafted from monopoles
// (startup_scripts/the_cube_harmonics_quadrupoles.js). the_cube_harmonics.js runs the resonator.

// The Quadrupole Coil and Resonator are crafted in the Elite Table, which takes Dark Matter
// (table_tiers.js), each around its dipole counterpart. The coil takes a level-2 compressed invar
// block and a level-1 brass block, and the resonator level-3 Luminessence blocks, for automating them at scale. Twelve coils make the three squares,
// two a craft.
const quadrupoleTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const quadrupoleTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = quadrupoleTableIngredient(key[symbol]) })
  return ingredients
}

ServerEvents.recipes(event => {
  const quadrupoles = global.cubeHarmonics.quadrupoles
  // Energite and Celestigem on the diagonals, like the coils around The Cube
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 3,
    pattern: ['DSSWSSD', 'SEGMGES', 'SLEFELS', 'PMFCFMP', 'SLEFELS', 'SEGMGES', 'DSSBSSD'],
    key: quadrupoleTableKey({
      D: 'projecte:dark_matter_block',
      S: 'railcraft:steel_plate',
      P: 'oritech:motor',
      W: 'compress:railcraft/invar_block/2',
      B: 'compress:railcraft/brass_block/1',
      E: 'oritech:energite_block',
      G: 'justdirethings:celestigem',
      L: 'oritech:enderic_lens',
      M: 'oritech:magnetic_coil',
      F: 'oritech:flux_gate',
      C: global.cubeHarmonics.dipoles.coilId,
    }),
    result: { id: quadrupoles.coilId, count: 2 },
  }).id(quadrupoles.coilId)

  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 3,
    pattern: ['AGAQAGA', 'GFDHDFG', 'ADEXEDA', 'KHXRXHK', 'ADEXEDA', 'GFDHDFG', 'AGAQAGA'],
    key: quadrupoleTableKey({
      A: 'minecraft:amethyst_block',
      G: 'justdirethings:celestigem',
      K: 'extendedcrafting:elite_catalyst',
      F: 'oritech:flux_gate',
      D: 'projecte:dark_matter',
      H: 'oritech:advanced_battery',
      Q: 'compress:extendedcrafting/luminessence_block/3',
      E: 'oritech:energite_block',
      X: 'projecte:red_matter',
      R: global.cubeHarmonics.dipoles.resonator.id,
    }),
    result: { id: quadrupoles.resonator.id },
  }).id(quadrupoles.resonator.id)
})

// x²-y² is X against Y; 3z²-r² = 2z²-x²-y² is two Z against X and Y. At eight per craft, one
// monopole per axis a second feeds two burns a second.
ServerEvents.recipes(event => {
  const quadrupoles = global.cubeHarmonics.quadrupoles
  event.shapeless(Item.of(quadrupoles.x2y2Id, 8), ['kubejs:x_monopole', 'kubejs:y_monopole'])
    .id('kubejs:x2_y2_quadrupole')
  event.shapeless(Item.of(quadrupoles.z2Id, 8), ['kubejs:z_monopole', 'kubejs:z_monopole', 'kubejs:x_monopole', 'kubejs:y_monopole'])
    .id('kubejs:z2_quadrupole')
})
