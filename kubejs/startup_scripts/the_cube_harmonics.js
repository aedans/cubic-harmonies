// Cube harmonics: power The Cube makes on top of its own FE, collected by building around it.
// Each degree is a harder logistics problem than the last:
//   ℓ = 0: FE straight out of every face (the_cube.js).
//   ℓ = 1, dipoles (the_cube_harmonics_dipoles.js): coils on the axes, three item streams
//     routed into the right faces of one resonator.
//   ℓ = 2, quadrupoles (the_cube_harmonics_quadrupoles.js): coils on the plane diagonals
//     (The Cube's edges) making signed items that have to be sorted, plus two components
//     crafted from ℓ = 1's monopoles, so ℓ = 1 has to be deliberately unbalanced to feed it.
//
// Every layer works the same way (server_scripts/the_cube_harmonics.js). A layer's coils
// collect within COIL_RANGE blocks of The Cube on every axis. A layer has groups: axes for
// dipoles, planes for quadrupoles. A coil is in a group when its offset from The Cube is
// non-zero on exactly the group's axes, all by the same distance. Its images are the offsets
// with every sign flipped among those axes; a coil whose images all hold the same kind of coil
// is matched. Each period of PERIOD Cube ticks, a layer makes perPeriod items per group, split
// into shares:
//   - each matched set (a coil and its images) takes a share of matched items, split evenly
//     between its coils, signed by the product of the coil's signs;
//   - each unmatched coil in the group takes a share as the group's unmatched item;
//   - each unaligned coil (in range, in no group) takes a share of every group as Harmonic
//     Noise.
// So stray coils eat into the matched output. Shares can be fractions of an item; each coil
// keeps the remainder until it makes a whole one. A Time Wand on The Cube shortens the period.
//
// A coil's colour shows its state, kept in the block's `state` property, whose values are the
// layer's states in order; assets/kubejs/blockstates gives each its model. Every layer starts
// with out of range (black), unaligned (gray) and unmatched (white).
//
// Only matched items make FE, in each layer's resonator. Monopoles and Harmonic Noise are for
// crafting.

const COIL_RANGE = 8
const PERIOD = 20

const IntegerProperty = Java.loadClass('net.minecraft.world.level.block.state.properties.IntegerProperty')

global.cubeHarmonics = {
  coilRange: COIL_RANGE,
  period: PERIOD,
  noiseId: 'kubejs:harmonic_noise',
  // The states every layer's coils start with.
  baseStates: ['out_of_range', 'unaligned', 'unmatched'],
  // Filled by the_cube_harmonics_*.js, which load after this file.
  layers: [],
}

// Registers a layer's coil block: `name` under kubejs, with a `state` property over its
// states. Every item a coil makes is tagged kubejs:harmonics so its one slot accepts it.
global.cubeHarmonics.createCoil = (event, layer, name, displayName) => {
  event.create(name)
    .displayName(displayName)
    .soundType('copper')
    .mapColor('color_orange')
    .hardness(5)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .property(IntegerProperty.create('state', 0, layer.states.length - 1))
    .texture(`kubejs:block/${name}_out_of_range`)
    .blockEntity(entity => {
      // Ticks to tell The Cube where it is, and to turn black once The Cube stops reaching it.
      entity.serverTicking()
      entity.tickFrequency(PERIOD)
      // One slot on every side. A full coil wastes what it makes.
      entity.inventory('harmonics', [], 1, 1, '#kubejs:harmonics')
    })
}

StartupEvents.registry('item', event => {
  event.create('harmonic_noise')
    .displayName('Harmonic Noise')
    .texture('kubejs:item/harmonic_noise')
    .tag(['kubejs:harmonics'])
})
