// ℓ = 1 harmonics, dipoles (rules in the_cube_harmonics.js). Dipole Coils sit on The Cube's
// axes; a matched pair is two coils at the same distance on opposite sides. Each period makes
// DIPOLES_PER_PERIOD per axis: matched pairs get that axis's dipole (red, green or blue), unmatched
// coils its monopole (white). Both poles of a pair make the same dipole.
//
// A Harmonic Resonator turns one X, one Y and one Z Dipole into FE. Each axis goes in along its
// own axis: X Dipoles through its east and west faces, Y through top and bottom, Z through north
// and south.
// Matched pairs on all three axes make 6 dipoles a second, two full sets, which a resonator
// turns into 2 x 1,000 FE: 100 FE/t, doubling The Cube's 50. One resonator keeps up
// with one Cube.

const DIPOLES_PER_PERIOD = 2
const DIPOLE_RESONATOR_FE_PER_TICK = 100
const DIPOLE_RESONATOR_TICKS_PER_SET = 10

// Red, green and blue for X, Y and Z, as in the debug screen's axes.
const DIPOLE_AXES = [
  { axis: 'x', sides: ['east', 'west'] },
  { axis: 'y', sides: ['up', 'down'] },
  { axis: 'z', sides: ['north', 'south'] },
]

global.cubeHarmonics.dipoles = {
  name: 'Dipoles',
  degree: 1,
  coilId: 'kubejs:dipole_coil',
  states: global.cubeHarmonics.baseStates.concat(DIPOLE_AXES.map(axis => axis.axis)),
  perPeriod: DIPOLES_PER_PERIOD,
  groups: DIPOLE_AXES.map(axis => ({
    name: axis.axis,
    axes: [axis.axis],
    matched: { state: axis.axis, itemId: `kubejs:${axis.axis}_dipole` },
    unmatched: { state: 'unmatched', itemId: `kubejs:${axis.axis}_monopole` },
  })),
  resonator: {
    id: 'kubejs:harmonic_resonator',
    fePerTick: DIPOLE_RESONATOR_FE_PER_TICK,
    ticksPerSet: DIPOLE_RESONATOR_TICKS_PER_SET,
    buffer: global.cubeHarmonics.resonatorBuffer,
    // What one burn takes: one of each axis's dipole.
    inputs: DIPOLE_AXES.map(axis => ({ itemId: `kubejs:${axis.axis}_dipole`, count: 1, sides: axis.sides })),
  },
}
global.cubeHarmonics.layers.push(global.cubeHarmonics.dipoles)

StartupEvents.registry('item', event => {
  DIPOLE_AXES.forEach(axis => {
    const name = axis.axis.toUpperCase()
    event.create(`${axis.axis}_dipole`)
      .displayName(`${name} Dipole`)
      .texture(`kubejs:item/${axis.axis}_dipole`)
      .tag(['kubejs:harmonics'])
    event.create(`${axis.axis}_monopole`)
      .displayName(`${name} Monopole`)
      .texture(`kubejs:item/${axis.axis}_monopole`)
      .tag(['kubejs:harmonics'])
  })
})

StartupEvents.registry('block', event => {
  global.cubeHarmonics.createCoil(event, global.cubeHarmonics.dipoles, 'dipole_coil', 'Dipole Coil')

  global.cubeHarmonics.createResonator(event, global.cubeHarmonics.dipoles, 'harmonic_resonator',
    'Harmonic Resonator', 'color_purple', 'minecraft:block/amethyst_block')
})
