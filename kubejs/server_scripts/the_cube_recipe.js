// A temporary endgame recipe for a second Cube, in the Ultimate Table, until the pack has a
// real one (TODO.md). It holds one of everything the pack's challenges make, each pushed as far
// as an endgame base can take it, so every challenge is in it even when another part already
// covers it. It's built around a Black Hole, which only a particle collision at Oritech's black
// hole speed makes (about 100,000 FE/t, PRICING.md) and which drops itself when mined
// (data/oritech/loot_table/blocks/black_hole_block.json). ProjectE can't price that, or the
// harmonics, so The Cube has no EMC: each one makes 50 FE/t forever, so any price would let
// condensing Cubes pay for itself.
//
// The grid is four rings around the Black Hole, inside out:
//   1. The harmonic machines: every coil and resonator, an Unstable Container (a Large Energy
//      Storage) and an Ultimate Auto Table.
//   2. Every harmonic, Harmonic Noise included.
//   3. Oritech's endgame parts and the other mods' rarest crafted items.
//   4. Compressed blocks, each at the level that stands for automating it at endgame scale.
//      The endgame budget is one Cube with every harmonic degree, about 2,000 FE/t:
//      - Luminessence, level 4 (59,049): crafting takes about 130 FE each in Basic Auto Tables, a few
//        minutes of that budget on some 150 tables.
//      - Metals, gems and alloys with an ample source (the Orest, deep nethers, Goo on
//        abundant blocks), level 3 (6,561 ingots); Goo on diamonds and netherite, and the
//        matters, levels 1 to 2.
//      - Fluxite and what's alloyed from it, level 1 (81): amethyst clusters grow at their own
//        pace, so it can't scale like the rest.
//      - What everyday tech is made from (INGREDIENTS.md): silicon, soul sand and obsidian at
//        6,561, bones at 729 blocks, and plastic, Wooden Ties and Biosteel, which take slower
//        farms, at level 2.
//      Each was a level higher, which came to about 90 Ultimate Tables on top of the octupole coils: a long
//      wait with nothing new to build.
//      Materials another block here already takes are left out: iron, gold and diamonds, which the
//      Philosopher's Stone makes from emeralds; coal, in steel and Red Matter; redstone, in
//      Redstone Ingots; invar, which is iron and nickel; and Dark Matter, in Red Matter.

const cubeTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }

const CUBE_GRID_SIZE = 9
// One symbol per cell; a recipe key is one character.
const CUBE_SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@$%&*+=?<>()[]{}^~|/;:'

// Each ring's cells, from the top-left clockwise; ring d has 8d cells.
const CUBE_RINGS = [
  [
    global.cubeHarmonics.octupoles.coilId,
    global.cubeHarmonics.octupoles.resonator.id,
    global.cubeHarmonics.quadrupoles.coilId,
    global.cubeHarmonics.quadrupoles.resonator.id,
    global.cubeHarmonics.dipoles.coilId,
    global.cubeHarmonics.dipoles.resonator.id,
    'extendedcrafting:ultimate_auto_table',
    'oritech:unstable_container',
  ],
  [
    'kubejs:x_dipole', 'kubejs:y_dipole', 'kubejs:z_dipole',
    'kubejs:xy_quadrupole', 'kubejs:yz_quadrupole', 'kubejs:zx_quadrupole',
    global.cubeHarmonics.quadrupoles.x2y2Id, global.cubeHarmonics.quadrupoles.z2Id,
    global.cubeHarmonics.octupoles.xyzId,
    'kubejs:x_y2_z2_octupole', 'kubejs:y_z2_x2_octupole', 'kubejs:z_x2_y2_octupole',
    'kubejs:x3_octupole', 'kubejs:y3_octupole', 'kubejs:z3_octupole',
    global.cubeHarmonics.noiseId,
  ],
  [
    'oritech:prometheum_ingot', 'oritech:overcharged_crystal', 'oritech:unholy_intelligence',
    'oritech:heisenberg_compensator', 'oritech:super_ai_chip', 'oritech:advanced_computing_engine',
    'oritech:flux_gate', 'oritech:enderic_lens', 'oritech:advanced_battery', 'oritech:ion_thruster',
    'oritech:motor', 'oritech:processing_unit', 'oritech:magnetic_coil', 'oritech:silicon_wafer',
    'oritech:reinforced_carbon_sheet', 'oritech:machine_plating_block', 'oritech:dubios_container',
    'minecraft:nether_star', 'extendedcrafting:ultimate_catalyst', 'extendedcrafting:ultimate_component',
    'justabattery:battery', 'batterybox:battery_box', 'cube_tweaks:quartz_pipe',
    'projecte:red_matter',
  ],
  [
    'compress:extendedcrafting/luminessence_block/4',
    'compress:extendedcrafting/redstone_ingot_block/3',
    'compress:extendedcrafting/ender_ingot_block/3',
    'compress:extendedcrafting/black_iron_block/3',
    'compress:justdirethings/ferricore_block/3',
    'compress:justdirethings/blazegold_block/2',
    'compress:justdirethings/celestigem_block/2',
    'compress:justdirethings/eclipsealloy_block/1',
    'compress:justdirethings/coalblock_t4/1',
    'compress:oritech/steel_block/3',
    'compress:oritech/electrum_block/2',
    'compress:oritech/duratium_block/1',
    'compress:oritech/fluxite_block/1',
    'compress:oritech/energite_block/1',
    'compress:oritech/adamant_block/1',
    'compress:projecte/red_matter_block/1',
    'compress:minecraft/lapis_block/3',
    'compress:minecraft/emerald_block/3',
    'compress:minecraft/quartz_block/3',
    'compress:minecraft/netherite_block/2',
    'compress:oritech/nickel_block/3',
    'compress:oritech/platinum_block/3',
    'compress:railcraft/brass_block/3',
    'compress:railcraft/bronze_block/3',
    'compress:extendedcrafting/nether_star_block/1',
    'compress:oritech/silicon_block/3',
    'compress:oritech/plastic_block/2',
    'compress:kubejs/wooden_tie_block/2',
    'compress:oritech/biosteel_block/2',
    'compress:minecraft/bone_block/3',
    'compress:minecraft/soul_sand/4',
    'compress:minecraft/obsidian/4',
  ],
]

// The cells at distance `ring` from the centre, from the top-left clockwise
const cubeRingCells = ring => {
  const centre = (CUBE_GRID_SIZE - 1) / 2
  const low = centre - ring
  const high = centre + ring
  const cells = []
  for (let col = low; col < high; col++) cells.push([low, col])
  for (let row = low; row < high; row++) cells.push([row, high])
  for (let col = high; col > low; col--) cells.push([high, col])
  for (let row = high; row > low; row--) cells.push([row, low])
  return cells
}

ServerEvents.recipes(event => {
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const grid = []
  for (let row = 0; row < CUBE_GRID_SIZE; row++) grid.push([])
  const centre = (CUBE_GRID_SIZE - 1) / 2
  const ids = ['oritech:black_hole_block']
  grid[centre][centre] = CUBE_SYMBOLS.charAt(0)
  CUBE_RINGS.forEach((items, index) => {
    const cells = cubeRingCells(index + 1)
    if (cells.length !== items.length) throw new Error(`The Cube's ring ${index + 1} needs ${cells.length} items, not ${items.length}`)
    cells.forEach((cell, i) => {
      grid[cell[0]][cell[1]] = CUBE_SYMBOLS.charAt(ids.length)
      ids.push(items[i])
    })
  })

  // Every id at once, so one reload shows them all; KubeJS stops at the first.
  const missing = ids.filter(id => !BuiltInRegistries.ITEM.containsKey(ResourceLocation.parse(id)))
  if (missing.length > 0) console.error(`[the cube] missing items: ${missing.join(', ')}`)

  const key = {}
  ids.forEach((id, i) => { key[CUBE_SYMBOLS.charAt(i)] = cubeTableIngredient(id) })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 4,
    pattern: grid.map(row => row.join('')),
    key: key,
    result: { id: global.theCube.id },
  }).id(global.theCube.id)
})
