// ℓ = 3 harmonics, octupoles (rules in the_cube_harmonics.js). Of ℓ = 3's seven components only
// xyz peaks off The Cube's faces and edges: on the body diagonals, towards its 8 corners.
// Octupole Coils sit there, at (±d, ±d, ±d). A matched set is all eight corners, so every coil
// of it makes an XYZ Octupole. Each period makes OCTUPOLES_PER_PERIOD, so one full set gives
// each coil one every eight periods. Unmatched coils make Harmonic Noise.
//
// The other six are crafted (server_scripts/the_cube_harmonics_octupoles.js) as a dipole times
// a quadrupole. Under the cube's symmetry, x times the two axial quadrupoles (x²−y² and
// 3z²−r²) gives exactly the two octupoles odd in x alone, and x times yz gives xyz. In the
// normalized basis, with signs dropped as everywhere else:
//   - x³, really x(5x²−3r²), peaks along the x axis. It needs 3x²−r², which is 3/4 X²−Y² and
//     1/4 Z², so an X³ Octupole is an X Monopole, three X²−Y² and one Z² Quadrupole; Y³ the
//     same with a Y Monopole. z³ needs 3z²−r² alone: a Z Monopole and four Z².
//   - x(y²−z²) peaks in the xy and xz planes, 54.7° off the x axis, and is zero on the
//     diagonals between y and z. y²−z² is the other mix, 1/4 X²−Y² and 3/4 Z², so an
//     X(Y²−Z²) Octupole is an X Monopole, one X²−Y² and three Z²; Y(Z²−X²) the same with a Y
//     Monopole. z(x²−y²) needs x²−y² alone: a Z Monopole and four X²−Y².
//   - An XYZ Octupole can also be crafted from a monopole and the perpendicular plane's
//     quadrupole, X and YZ, as an alternative to the corner coils that costs the Quadrupole
//     Resonator's input.
// The six together take twelve each of X²−Y² and Z², which balance, as the cube's symmetry
// requires. The product of a dipole and a quadrupole also holds a dipole part, which the
// recipes drop.
//
// An Octupole Resonator burns one of each of the seven. Each axis's two octupoles go in along
// that axis, as dipoles do: X through east and west, Y top and bottom, Z north and south. XYZ
// goes in through any face.
//
// Rates: one burn a second takes an eighth of a craft of each crafted octupole, at eight a
// craft. That's a quarter of a monopole per axis, and one and a half each of X²−Y² and Z², which
// take another 3/16 of a craft each, three eighths of a monopole per axis. So ℓ = 3 costs five
// eighths of a monopole per axis a second, the same on every axis. With ℓ = 2 at its full two
// burns, ℓ = 1 has to make 1.625 monopoles per axis of its 2: five unmatched coils per axis
// besides the pair make 1.67, leaving about 17 FE/t. A burn of 32,000 FE is 1,600 FE/t, a net
// gain of about 1,500, four times ℓ = 2's, and the full stack of about 2,070 FE/t is forty
// times The Cube's 50.
//
// Crafting XYZ pays more. With every Dipole Coil unmatched and the other resonators idle, three
// Octupole Resonators, one on the corner coils' XYZ and two on crafted XYZ, take 1.96 of the 2
// monopoles per axis and make 4,800 FE/t. That's allowed.

const OCTUPOLES_PER_PERIOD = 1
const OCTUPOLE_RESONATOR_FE_PER_TICK = 1600
const OCTUPOLE_RESONATOR_TICKS_PER_SET = 20

// The two octupoles of each axis, and the faces they go in through
const OCTUPOLE_AXES = [
  { axis: 'x', edge: 'x_y2_z2', edgeName: 'X(Y²−Z²)', sides: ['east', 'west'] },
  { axis: 'y', edge: 'y_z2_x2', edgeName: 'Y(Z²−X²)', sides: ['up', 'down'] },
  { axis: 'z', edge: 'z_x2_y2', edgeName: 'Z(X²−Y²)', sides: ['north', 'south'] },
]

const edgeOctupoleId = axis => `kubejs:${axis.edge}_octupole`
const axialOctupoleId = axis => `kubejs:${axis.axis}3_octupole`

global.cubeHarmonics.octupoles = {
  name: 'Octupoles',
  degree: 3,
  coilId: 'kubejs:octupole_coil',
  states: global.cubeHarmonics.baseStates.concat(['xyz']),
  perPeriod: OCTUPOLES_PER_PERIOD,
  groups: [{
    name: 'xyz',
    axes: ['x', 'y', 'z'],
    matched: { state: 'xyz', itemId: 'kubejs:xyz_octupole' },
    unmatched: { state: 'unmatched', itemId: global.cubeHarmonics.noiseId },
  }],
  xyzId: 'kubejs:xyz_octupole',
  axes: OCTUPOLE_AXES.map(axis => ({ axis: axis.axis, edgeId: edgeOctupoleId(axis), axialId: axialOctupoleId(axis) })),
  resonator: {
    id: 'kubejs:octupole_resonator',
    fePerTick: OCTUPOLE_RESONATOR_FE_PER_TICK,
    ticksPerSet: OCTUPOLE_RESONATOR_TICKS_PER_SET,
    buffer: global.cubeHarmonics.resonatorBuffer,
    // What one burn takes: one of each component.
    inputs: [{ itemId: 'kubejs:xyz_octupole', count: 1, sides: global.cubeHarmonics.resonatorSides }]
      .concat(OCTUPOLE_AXES.map(axis => ({ itemId: edgeOctupoleId(axis), count: 1, sides: axis.sides })))
      .concat(OCTUPOLE_AXES.map(axis => ({ itemId: axialOctupoleId(axis), count: 1, sides: axis.sides }))),
  },
}
global.cubeHarmonics.layers.push(global.cubeHarmonics.octupoles)

StartupEvents.registry('item', event => {
  event.create('xyz_octupole')
    .displayName('XYZ Octupole')
    .texture('kubejs:item/xyz_octupole')
    .tag(['kubejs:harmonics'])
  OCTUPOLE_AXES.forEach(axis => {
    event.create(`${axis.edge}_octupole`)
      .displayName(`${axis.edgeName} Octupole`)
      .texture(`kubejs:item/${axis.edge}_octupole`)
      .tag(['kubejs:harmonics'])
    event.create(`${axis.axis}3_octupole`)
      .displayName(`${axis.axis.toUpperCase()}³ Octupole`)
      .texture(`kubejs:item/${axis.axis}3_octupole`)
      .tag(['kubejs:harmonics'])
  })
})

StartupEvents.registry('block', event => {
  global.cubeHarmonics.createCoil(event, global.cubeHarmonics.octupoles, 'octupole_coil', 'Octupole Coil')
  global.cubeHarmonics.createResonator(event, global.cubeHarmonics.octupoles, 'octupole_resonator',
    'Octupole Resonator', 'color_orange', 'minecraft:block/raw_copper_block')
})
