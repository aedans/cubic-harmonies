// ℓ = 2 harmonics, quadrupoles (rules in the_cube_harmonics.js). Three of ℓ = 2's five
// components, xy, yz and zx, peak on the diagonals of a plane through The Cube, towards its 12
// edges. Quadrupole Coils sit there: at (±d, ±d, 0) for XY and likewise for YZ and ZX. A
// matched set is all four corners of one plane's square, which together collect the whole
// four-lobed pattern, so every coil of it makes the same plane's quadrupole, as both coils of a
// dipole pair make the same dipole. Each period makes QUADRUPOLES_PER_PERIOD per plane, so one
// full square gives each coil one a period. Unmatched coils make Harmonic Noise.
//
// The other two components, x²-y² and z² (3z²-r²), lie on the axes the dipoles already use,
// so they are crafted from monopoles (server_scripts/the_cube_harmonics_quadrupoles.js), which
// only unmatched Dipole Coils make, at the expense of dipoles.
//
// A Quadrupole Resonator burns two of each of the five components. Each plane's quadrupoles go
// in along that plane's normal axis: XY through north and south, YZ east and west, ZX top and
// bottom. X²-Y² and Z² go in through any face. Inputs are buffered up to BUFFER of each; what
// arrives beyond that is lost, so the inputs have to be balanced.
//
// Rates: full squares on all three planes make 12 quadrupoles a second, two burns, which
// need four each of X²-Y² and Z². Crafting eight at a time, that's one X, Y and Z Monopole a
// second: one matched pair and one unmatched coil per axis, which halves ℓ = 1 to 50 FE/t.
// Two burns of 4,000 FE make 400 FE/t, a net gain of 350 FE/t: each degree is worth about four
// times the last, and the full stack of 500 FE/t is ten times The Cube's 50.

const QUADRUPOLES_PER_PERIOD = 4
const QUADRUPOLE_RESONATOR_FE_PER_TICK = 400
const QUADRUPOLE_RESONATOR_TICKS_PER_SET = 10
const QUADRUPOLE_RESONATOR_BUFFER = 16

// Yellow, cyan and magenta: the mixes of each plane's two axis colours.
const QUADRUPOLE_PLANES = [
  { plane: 'xy', axes: ['x', 'y'], sides: ['north', 'south'] },
  { plane: 'yz', axes: ['y', 'z'], sides: ['east', 'west'] },
  { plane: 'zx', axes: ['z', 'x'], sides: ['up', 'down'] },
]

const QUADRUPOLE_RESONATOR_SIDES = ['north', 'south', 'east', 'west', 'up', 'down']

const planeQuadrupoleId = plane => `kubejs:${plane.plane}_quadrupole`
const quadrupoleSideTag = side => `kubejs:quadrupole_resonator_${side}`

global.cubeHarmonics.quadrupoles = {
  name: 'Quadrupoles',
  degree: 2,
  coilId: 'kubejs:quadrupole_coil',
  states: global.cubeHarmonics.baseStates.concat(QUADRUPOLE_PLANES.map(plane => plane.plane)),
  perPeriod: QUADRUPOLES_PER_PERIOD,
  groups: QUADRUPOLE_PLANES.map(plane => ({
    name: plane.plane,
    axes: plane.axes,
    matched: { state: plane.plane, itemId: planeQuadrupoleId(plane) },
    unmatched: { state: 'unmatched', itemId: global.cubeHarmonics.noiseId },
  })),
  x2y2Id: 'kubejs:x2_y2_quadrupole',
  z2Id: 'kubejs:z2_quadrupole',
  resonator: {
    id: 'kubejs:quadrupole_resonator',
    fePerTick: QUADRUPOLE_RESONATOR_FE_PER_TICK,
    ticksPerSet: QUADRUPOLE_RESONATOR_TICKS_PER_SET,
    buffer: QUADRUPOLE_RESONATOR_BUFFER,
    sides: QUADRUPOLE_RESONATOR_SIDES,
    // What one burn takes: two of each component.
    inputs: QUADRUPOLE_PLANES.map(plane => ({ itemId: planeQuadrupoleId(plane), count: 2 }))
      .concat([{ itemId: 'kubejs:x2_y2_quadrupole', count: 2 }, { itemId: 'kubejs:z2_quadrupole', count: 2 }]),
  },
}
global.cubeHarmonics.layers.push(global.cubeHarmonics.quadrupoles)

// Each item is tagged with the resonator faces it may enter through.
StartupEvents.registry('item', event => {
  QUADRUPOLE_PLANES.forEach(plane => {
    event.create(`${plane.plane}_quadrupole`)
      .displayName(`${plane.plane.toUpperCase()} Quadrupole`)
      .texture(`kubejs:item/${plane.plane}_quadrupole`)
      .tag(['kubejs:harmonics'].concat(plane.sides.map(quadrupoleSideTag)))
  })
  event.create('x2_y2_quadrupole')
    .displayName('X²−Y² Quadrupole')
    .texture('kubejs:item/x2_y2_quadrupole')
    .tag(QUADRUPOLE_RESONATOR_SIDES.map(quadrupoleSideTag))
  event.create('z2_quadrupole')
    .displayName('Z² Quadrupole')
    .texture('kubejs:item/z2_quadrupole')
    .tag(QUADRUPOLE_RESONATOR_SIDES.map(quadrupoleSideTag))
})

// Blocks register before items, so inventory filters name the items' tags, not their ids.
StartupEvents.registry('block', event => {
  global.cubeHarmonics.createCoil(event, global.cubeHarmonics.quadrupoles, 'quadrupole_coil', 'Quadrupole Coil')

  const bufferFe = QUADRUPOLE_RESONATOR_FE_PER_TICK * global.theCube.bufferTicks
  event.create('quadrupole_resonator')
    .displayName('Quadrupole Resonator')
    .soundType('amethyst')
    .mapColor('color_magenta')
    .hardness(5)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .texture('minecraft:block/budding_amethyst')
    .blockEntity(entity => {
      entity.serverTicking()
      // One slot per face, emptied into the buffer every tick.
      QUADRUPOLE_RESONATOR_SIDES.forEach(side => {
        entity.inventory(side, [side], 1, 1, `#${quadrupoleSideTag(side)}`)
      })
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], bufferFe, 0, bufferFe, bufferFe)
    })
})
