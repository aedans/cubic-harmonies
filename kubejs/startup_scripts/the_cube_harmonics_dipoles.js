// ℓ = 1 harmonics, dipoles (rules in the_cube_harmonics.js). Dipole Coils sit on The Cube's
// axes; a matched pair is two coils at the same distance on opposite sides. Each period makes
// DIPOLES_PER_PERIOD per axis: matched pairs get that axis's dipole (red, green or blue), unmatched
// coils its monopole (white). Both poles of a pair make the same dipole.
//
// A Harmonic Resonator turns one X, one Y and one Z Dipole into FE. Each axis goes in along its
// own axis: X Dipoles through its east and west faces, Y through top and bottom, Z through north
// and south. Matched pairs on all three axes make 6 dipoles a second, two full sets, which a
// resonator turns into 2 x 1,000 FE: 100 FE/t, doubling The Cube's 50. One resonator keeps up
// with one Cube at 1x; a Time Wand needs one per speed level.

const DIPOLES_PER_PERIOD = 2
const DIPOLE_RESONATOR_FE_PER_TICK = 100
const DIPOLE_RESONATOR_TICKS_PER_SET = 10

// Red, green and blue for X, Y and Z, as in the debug screen's axes.
const DIPOLE_AXES = [
  { axis: 'x', sides: ['east', 'west'] },
  { axis: 'y', sides: ['up', 'down'] },
  { axis: 'z', sides: ['north', 'south'] },
]

const dipoleItem = axis => ({ state: axis.axis, itemId: `kubejs:${axis.axis}_dipole` })

global.cubeHarmonics.dipoles = {
  name: 'Dipoles',
  coilId: 'kubejs:dipole_coil',
  states: global.cubeHarmonics.baseStates.concat(DIPOLE_AXES.map(axis => axis.axis)),
  perPeriod: DIPOLES_PER_PERIOD,
  groups: DIPOLE_AXES.map(axis => ({
    name: axis.axis,
    axes: [axis.axis],
    positive: dipoleItem(axis),
    negative: dipoleItem(axis),
    unmatched: { state: 'unmatched', itemId: `kubejs:${axis.axis}_monopole` },
  })),
  axes: DIPOLE_AXES,
  resonator: {
    id: 'kubejs:harmonic_resonator',
    fePerTick: DIPOLE_RESONATOR_FE_PER_TICK,
    ticksPerSet: DIPOLE_RESONATOR_TICKS_PER_SET,
  },
}
global.cubeHarmonics.layers.push(global.cubeHarmonics.dipoles)

// Dipoles are also tagged kubejs:<axis>_dipoles, the resonator's filter for that axis.
StartupEvents.registry('item', event => {
  DIPOLE_AXES.forEach(axis => {
    const name = axis.axis.toUpperCase()
    event.create(`${axis.axis}_dipole`)
      .displayName(`${name} Dipole`)
      .texture(`kubejs:item/${axis.axis}_dipole`)
      .tag(['kubejs:harmonics', `kubejs:${axis.axis}_dipoles`])
    event.create(`${axis.axis}_monopole`)
      .displayName(`${name} Monopole`)
      .texture(`kubejs:item/${axis.axis}_monopole`)
      .tag(['kubejs:harmonics'])
  })
})

// Blocks register before items, so inventory filters name the items' tags, not their ids.
StartupEvents.registry('block', event => {
  global.cubeHarmonics.createCoil(event, global.cubeHarmonics.dipoles, 'dipole_coil', 'Dipole Coil')

  const setFe = DIPOLE_RESONATOR_FE_PER_TICK * DIPOLE_RESONATOR_TICKS_PER_SET
  event.create('harmonic_resonator')
    .displayName('Harmonic Resonator')
    .soundType('amethyst')
    .mapColor('color_purple')
    .hardness(5)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .texture('minecraft:block/amethyst_block')
    .blockEntity(entity => {
      entity.serverTicking()
      // One slot per axis, reachable only from that axis's two faces, so one axis can't
      // fill the others' slots.
      DIPOLE_AXES.forEach(axis => {
        entity.inventory(axis.axis, axis.sides, 1, 1, `#kubejs:${axis.axis}_dipoles`)
      })
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], setFe, 0, setFe, setFe)
    })
})
