// The second Cube, in the Ultimate Table: the goal for players who keep going after every harmonic (DESIGN.md,
// Progression). It's sized for a factory with every optimization, about 4 hours of FE with every harmonic running, and four times
// that for one with none. Whenever new content makes one of these cheaper, raise it, so The Cube gets harder as the
// pack grows and nothing before it does.
//
// It's built around a Black Hole, which only a particle collision at Oritech's black hole speed makes (about 100,000
// FE/t, PRICING.md) and which drops itself when mined (data/oritech/loot_table/blocks/black_hole_block.json). ProjectE
// can't price that, or the harmonics, so The Cube has no EMC: each one makes 50 FE/t forever, so any price would let
// condensing Cubes pay for itself.
//
// The grid is four rings around the Black Hole, inside out:
//   1. The harmonic machines: every coil and resonator, an Unstable Container (a Large Energy
//      Storage) and an Ultimate Auto Table.
//   2. Every harmonic, Harmonic Noise included.
//   3. What each of the pack's optional challenges makes: Oritech's last parts, jewelry taken apart, an Ore Sapling
//      from an Orest, a catalyst, all sixteen shulker colors, and the mob farms' drops.
//   4. Every other resource, each at the level that stands for automating it at endgame scale. What takes the most
//      FE and has the most to gain from optimizing (bronze, brass, biosteel, plastic, electrum, Duratium and Red
//      Matter) fills two cells, both at one level so neither hides nine times the cost of the other. Mob drops go up to level 5 for the same reason.
// Materials another block here already takes are left out: iron, gold and diamonds, which the Philosopher's Stone makes
// from emeralds; coal, in steel and Red Matter; redstone, in Redstone Ingots; quartz, in silicon; invar, which is iron
// and nickel; and Dark Matter, in Red Matter.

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
  global.harmonicCrown.harmonics,
  [
    'oritech:prometheum_ingot',
    'oritech:overcharged_crystal',
    'oritech:unholy_intelligence',
    'oritech:heisenberg_compensator',
    'oritech:super_ai_chip',
    'oritech:enderic_lens',
    'oritech:dubios_container',
    'oritech:ion_thruster',
    'extendedcrafting:ultimate_catalyst',
    'cube_tweaks:precision_uncrafter',
    'cube_tweaks:ore_sapling',
    'cube_tweaks:rejuvenation_catalyst',
    'compress:kubejs/shulker_shell_block/1',
    'compress:minecraft/sculk/4',
    'compress:kubejs/ender_pearl_block/4',
    'compress:kubejs/blaze_powder_block/5',
    'compress:kubejs/gunpowder_block/5',
    'compress:kubejs/rotten_flesh_block/5',
    'compress:minecraft/bone_block/3',
    'compress:kubejs/wooden_tie_block/3',
    'compress:minecraft/soul_sand/4',
    'compress:minecraft/obsidian/4',
    'compress:justdirethings/coalblock_t4/1',
    'compress:extendedcrafting/nether_star_block/1',
  ],
  [
    'compress:railcraft/brass_block/4',
    'compress:railcraft/brass_block/4',
    'compress:railcraft/bronze_block/3',
    'compress:railcraft/bronze_block/3',
    'compress:oritech/biosteel_block/4',
    'compress:oritech/biosteel_block/4',
    'compress:oritech/plastic_block/3',
    'compress:oritech/plastic_block/3',
    'compress:oritech/electrum_block/3',
    'compress:oritech/electrum_block/3',
    'compress:oritech/duratium_block/1',
    'compress:oritech/duratium_block/1',
    'compress:projecte/red_matter_block/1',
    'compress:projecte/red_matter_block/1',
    'compress:extendedcrafting/luminessence_block/4',
    'compress:extendedcrafting/redstone_ingot_block/3',
    'compress:extendedcrafting/ender_ingot_block/3',
    'compress:extendedcrafting/black_iron_block/3',
    'compress:justdirethings/ferricore_block/3',
    'compress:justdirethings/blazegold_block/3',
    'compress:justdirethings/celestigem_block/3',
    'compress:justdirethings/eclipsealloy_block/2',
    'compress:oritech/steel_block/3',
    'compress:oritech/fluxite_block/2',
    'compress:oritech/energite_block/2',
    'compress:oritech/adamant_block/2',
    'compress:minecraft/lapis_block/3',
    'compress:minecraft/emerald_block/3',
    'compress:minecraft/netherite_block/2',
    'compress:oritech/nickel_block/3',
    'compress:oritech/platinum_block/3',
    'compress:oritech/silicon_block/4',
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
