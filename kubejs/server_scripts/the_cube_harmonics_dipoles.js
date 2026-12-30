// The dipole tier's recipes. The Harmonic Resonator (startup_scripts/the_cube_harmonics_dipoles.js) is
// run by the_cube_harmonics.js.
//
// The Dipole Coil and Harmonic Resonator are crafted in the Advanced Table, which arrives after
// batteries and the Enderic Laser (table_tiers.js). Six coils make the three pairs, two a craft.
// The coil's grid is a dipole too: brass and Redstone Ingots on one pole, their duals bronze and
// Ender Ingots on the other, each pole capped with a level-1 compressed block of its ingot, around a
// level-1 electrum block. The resonator is built around a level-2 Luminessence block. Compressed blocks stand for automating
// a material: higher tiers take them at higher levels.

const dipoleTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const dipoleTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = dipoleTableIngredient(key[symbol]) })
  return ingredients
}

ServerEvents.recipes(event => {
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 2,
    pattern: ['KRWRK', 'RBIBR', 'MIEIM', 'NZIZN', 'KNVNK'],
    key: dipoleTableKey({
      K: '#c:storage_blocks/copper',
      R: 'extendedcrafting:redstone_ingot',
      N: 'extendedcrafting:ender_ingot',
      W: 'compress:extendedcrafting/redstone_ingot_block/1',
      V: 'compress:extendedcrafting/ender_ingot_block/1',
      M: 'oritech:magnetic_coil',
      B: 'railcraft:brass_ingot',
      Z: 'railcraft:bronze_ingot',
      I: 'justdirethings:ferricore_ingot',
      E: 'compress:oritech/electrum_block/1',
    }),
    result: { id: global.cubeHarmonics.dipoles.coilId, count: 2 },
  }).id(global.cubeHarmonics.dipoles.coilId)

  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 2,
    pattern: ['AFMFA', 'FPBPF', 'MBKBM', 'FPBPF', 'AFMFA'],
    key: dipoleTableKey({
      A: 'minecraft:amethyst_block',
      F: 'oritech:fluxite',
      P: 'oritech:processing_unit',
      M: 'oritech:machine_plating_block',
      B: 'oritech:basic_battery',
      K: 'compress:extendedcrafting/luminessence_block/2',
    }),
    result: { id: global.cubeHarmonics.dipoles.resonator.id },
  }).id(global.cubeHarmonics.dipoles.resonator.id)
})
