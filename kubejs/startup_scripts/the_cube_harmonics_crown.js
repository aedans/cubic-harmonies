// The Harmonic Crown, the trophy for running every harmonic (docs/DESIGN.md, Progression). It's a stand-in for now: the recipe is
// real (server_scripts/the_cube_harmonics_crown.js), but it doesn't do anything yet (docs/TODO.md).

global.harmonicCrown = {
  id: 'kubejs:harmonic_crown',
  // One of everything The Cube gives off, which the second Cube takes too
  harmonics: [
    'kubejs:x_dipole', 'kubejs:y_dipole', 'kubejs:z_dipole',
    'kubejs:xy_quadrupole', 'kubejs:yz_quadrupole', 'kubejs:zx_quadrupole',
    'kubejs:x2_y2_quadrupole', 'kubejs:z2_quadrupole',
    'kubejs:xyz_octupole',
    'kubejs:x_y2_z2_octupole', 'kubejs:y_z2_x2_octupole', 'kubejs:z_x2_y2_octupole',
    'kubejs:x3_octupole', 'kubejs:y3_octupole', 'kubejs:z3_octupole',
    'kubejs:harmonic_noise',
  ],
}

StartupEvents.registry('item', event => {
  event.create('harmonic_crown')
    .displayName('Harmonic Crown')
    .texture('kubejs:item/harmonic_crown')
    .maxStackSize(1)
    .rarity('epic')
    .glow(true)
})
