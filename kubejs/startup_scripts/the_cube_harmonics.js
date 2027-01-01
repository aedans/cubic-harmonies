// Cube harmonics: power The Cube makes on top of its own FE, collected by building around it.
// Each degree is a harder logistics problem than the last:
//   ℓ = 0: FE straight out of every face (the_cube.js).
//   ℓ = 1, dipoles (the_cube_harmonics_dipoles.js): coils on the axes, three item streams
//     routed into the right faces of one resonator.
//   ℓ = 2, quadrupoles (the_cube_harmonics_quadrupoles.js): coils on the plane diagonals
//     (The Cube's edges) in squares of four, plus two components crafted from ℓ = 1's
//     monopoles, so ℓ = 1 has to be deliberately unbalanced to feed it, and a resonator that
//     needs all five in balance.
//   ℓ = 3, octupoles (the_cube_harmonics_octupoles.js): coils on the body diagonals (The
//     Cube's corners) in sets of eight, plus six components crafted from monopoles and
//     quadrupoles, so both lower degrees have to be unbalanced to feed it, and a resonator that
//     needs all seven in balance.
//
// Every layer works the same way (server_scripts/the_cube_harmonics.js). A layer's coils
// collect within COIL_RANGE blocks of The Cube on every axis. A layer has groups: axes for
// dipoles, planes for quadrupoles. A coil is in a group when its offset from The Cube is
// non-zero on exactly the group's axes, all by the same distance. Its images are the offsets
// with every sign flipped among those axes; a coil whose images all hold the same kind of coil
// is matched. Each period of PERIOD Cube ticks, a layer makes perPeriod items per group, split
// into shares:
//   - each matched set (a coil and its images) takes a share of the group's matched item,
//     split evenly between its coils;
//   - each unmatched coil in the group takes a share as the group's unmatched item;
//   - each unaligned coil (in range, in no group) takes a share of every group as Harmonic
//     Noise.
// So stray coils eat into the matched output. Shares can be fractions of an item; each coil
// keeps the remainder until it makes a whole one.
//
// A coil's colour shows its state, kept in the block's `state` property, whose values are the
// layer's states in order; assets/kubejs/blockstates gives each its model. Every layer starts
// with out of range (black), unaligned (gray) and unmatched (white).
//
// Only matched items make FE, in each layer's resonator. Monopoles and Harmonic Noise are for
// crafting. Every face of a resonator takes any harmonic and empties into a buffer every tick. An
// input that came through one of its own faces is kept up to RESONATOR_BUFFER; everything else is
// destroyed: other harmonics, inputs through the wrong face and what doesn't fit. A burn takes a
// set count of every input.

const COIL_RANGE = 8
const PERIOD = 20
// How many of each input every resonator holds: one full stack, at the pack's stack size of 9
// (max_stack_size.js)
const RESONATOR_BUFFER = 9
// Ticks of output a resonator's FE buffer holds. It doesn't store FE as The Cube does, since its items already do.
const RESONATOR_BUFFER_TICKS = 2

const RESONATOR_SIDES = ['north', 'south', 'east', 'west', 'up', 'down']

const IntegerProperty = Java.loadClass('net.minecraft.world.level.block.state.properties.IntegerProperty')

global.cubeHarmonics = {
  coilRange: COIL_RANGE,
  period: PERIOD,
  noiseId: 'kubejs:harmonic_noise',
  // The states every layer's coils start with.
  baseStates: ['out_of_range', 'unaligned', 'unmatched'],
  // Filled by the_cube_harmonics_*.js, which load after this file, alphabetically; sort by
  // `degree` where the order shows.
  layers: [],
  resonatorSides: RESONATOR_SIDES,
  resonatorBuffer: RESONATOR_BUFFER,
}

// Registers a layer's coil block: `name` under kubejs, with a `state` property over its
// states. Every harmonic, crafted ones included, is tagged kubejs:harmonics, which coils' and
// resonators' slots accept.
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

// Registers a layer's resonator: `name` under kubejs, with one slot per face that takes any
// harmonic, and an FE buffer that holds RESONATOR_BUFFER_TICKS of its output, so a burn's FE
// waits in its items until something takes it. Blocks register before items, so inventory filters
// name the items' tag, not their ids. Its model is assets/kubejs/models/block/<name>.json, whose faces
// are coloured for the harmonics that go in there.
global.cubeHarmonics.createResonator = (event, layer, name, displayName, mapColor) => {
  const bufferFe = layer.resonator.fePerTick * RESONATOR_BUFFER_TICKS
  event.create(name)
    .displayName(displayName)
    .soundType('amethyst')
    .mapColor(mapColor)
    .hardness(5)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('cube_tweaks:powers_quartz_pipes')
    // Energy Pipes joined to it stay off Battery Boxes, which they don't charge
    .tagBlock('cube_tweaks:keeps_cables_off_boxes')
    .blockEntity(entity => {
      entity.serverTicking()
      // One slot per face, emptied into the buffer every tick.
      RESONATOR_SIDES.forEach(side => {
        entity.inventory(side, [side], 1, 1, '#kubejs:harmonics')
      })
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], bufferFe, 0, bufferFe, bufferFe)
    })
}

StartupEvents.registry('item', event => {
  event.create('harmonic_noise')
    .displayName('Harmonic Noise')
    .texture('kubejs:item/harmonic_noise')
    .tag(['kubejs:harmonics'])
})
