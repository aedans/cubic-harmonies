// Adds the recipes for the octupoles crafted from monopoles and quadrupoles
// (startup_scripts/the_cube_harmonics_octupoles.js, which derives the ratios). The Octupole
// Resonator itself runs in the_cube_harmonics.js. At eight per craft, one burn a second takes an
// eighth of a craft of each.
//
// The Octupole Coil and Resonator are the last step before the second Cube, crafted in the Ultimate Table
// (table_tiers.js) from what that tier makes rather than around the quadrupole parts. A level higher, the eight coils
// cost about 70 times the Ultimate Table, where each step before is about four:
//   - The coil takes a level-2 compressed storage block of eight metals and gems, one for each
//     corner (one of iron, gold, diamond and emerald, since the Philosopher's Stone makes each from
//     the others, and bronze, brass and Fluxite, which take farms of their own; Fluxite
//     only at level 1, since amethyst clusters grow at their own pace), a level-1 netherite block, and level-2 Redstone and Ender Ingot blocks. Eight coils make the cube of corners, one
//     a craft.
//   - The resonator is built around an XYZ Octupole, which only a full cube of eight coils makes,
//     so the coils have to be placed and running before it's crafted. It also takes level-1
//     netherite blocks, eight level-2 Luminessence blocks (the quadrupole tier takes two) and
//     level-1 Dark Matter blocks.
// They take storage blocks, not ores, though an Orest's trees and the deep nethers give compressed
// ore straight away: a level-k ore holds about a level-(k-1) block's worth, but turning it into
// one means decompressing it, processing every ore and compressing the result again.

const octupoleTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const octupoleTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = octupoleTableIngredient(key[symbol]) })
  return ingredients
}

ServerEvents.recipes(event => {
  const octupoles = global.cubeHarmonics.octupoles
  // A metal or gem in each corner and edge, and the nether's in the middle
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 4,
    pattern: [
      '1SSS5SSS2',
      'SDAIFIADS',
      'SADEGEDAS',
      'SIEXWXEIS',
      '6FGVCVGF7',
      'SIEXWXEIS',
      'SADEGEDAS',
      'SDAIFIADS',
      '3SSS8SSS4',
    ],
    key: octupoleTableKey({
      1: 'compress:minecraft/coal_block/2',
      2: 'compress:oritech/platinum_block/2',
      3: 'compress:railcraft/bronze_block/2',
      4: 'compress:railcraft/brass_block/2',
      5: 'compress:minecraft/lapis_block/2',
      6: 'compress:oritech/fluxite_block/1',
      7: 'compress:minecraft/emerald_block/2',
      8: 'compress:oritech/nickel_block/2',
      C: 'compress:minecraft/netherite_block/1',
      W: 'compress:extendedcrafting/redstone_ingot_block/2',
      V: 'compress:extendedcrafting/ender_ingot_block/2',
      S: 'railcraft:steel_plate',
      D: 'oritech:duratium_ingot',
      A: 'oritech:adamant_ingot',
      E: 'oritech:energite_block',
      G: 'justdirethings:eclipsealloy_ingot',
      F: 'oritech:flux_gate',
      X: 'oritech:prometheum_ingot',
      I: 'oritech:super_ai_chip',
    }),
    result: { id: octupoles.coilId },
  }).id(octupoles.coilId)

  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 4,
    pattern: [
      'KNRRGRRNK',
      'NAHFEFHAN',
      'RHDQXQDHR',
      'RFQBUBQFR',
      'GEXUOUXEG',
      'RFQBUBQFR',
      'RHDQXQDHR',
      'NAHFEFHAN',
      'KNRRGRRNK',
    ],
    key: octupoleTableKey({
      O: global.cubeHarmonics.octupoles.xyzId,
      B: 'compress:minecraft/netherite_block/1',
      Q: 'compress:extendedcrafting/luminessence_block/2',
      G: 'compress:projecte/dark_matter_block/1',
      K: 'extendedcrafting:ultimate_catalyst',
      A: 'oritech:heisenberg_compensator',
      N: 'minecraft:nether_star',
      R: 'oritech:duratium_ingot',
      D: 'projecte:red_matter',
      H: 'oritech:adamant_ingot',
      F: 'oritech:flux_gate',
      E: 'oritech:energite_block',
      X: 'justdirethings:eclipsealloy_ingot',
      U: 'oritech:overcharged_crystal',
    }),
    result: { id: octupoles.resonator.id },
  }).id(octupoles.resonator.id)
})

ServerEvents.recipes(event => {
  const octupoles = global.cubeHarmonics.octupoles
  const quadrupoles = global.cubeHarmonics.quadrupoles
  const byAxis = {}
  octupoles.axes.forEach(axis => { byAxis[axis.axis] = axis })
  const recipe = (itemId, ingredients) => {
    event.shapeless(Item.of(itemId, 8), ingredients).id(itemId)
  }

  const times = (count, itemId) => {
    const items = []
    for (let i = 0; i < count; i++) items.push(itemId)
    return items
  }

  // x³ is the monopole against 3x²−r², three parts X²−Y² to one Z²; z³ against Z² alone.
  recipe(byAxis.x.axialId, ['kubejs:x_monopole'].concat(times(3, quadrupoles.x2y2Id), [quadrupoles.z2Id]))
  recipe(byAxis.y.axialId, ['kubejs:y_monopole'].concat(times(3, quadrupoles.x2y2Id), [quadrupoles.z2Id]))
  recipe(byAxis.z.axialId, ['kubejs:z_monopole'].concat(times(4, quadrupoles.z2Id)))

  // x(y²−z²) is the monopole against y²−z², one part X²−Y² to three Z²; z(x²−y²) against
  // X²−Y² alone.
  recipe(byAxis.x.edgeId, ['kubejs:x_monopole', quadrupoles.x2y2Id].concat(times(3, quadrupoles.z2Id)))
  recipe(byAxis.y.edgeId, ['kubejs:y_monopole', quadrupoles.x2y2Id].concat(times(3, quadrupoles.z2Id)))
  recipe(byAxis.z.edgeId, ['kubejs:z_monopole'].concat(times(4, quadrupoles.x2y2Id)))

  // xyz is any monopole against the perpendicular plane's quadrupole.
  const xyz = [['x', 'yz'], ['y', 'zx'], ['z', 'xy']]
  xyz.forEach(pair => {
    event.shapeless(Item.of(octupoles.xyzId, 8), [`kubejs:${pair[0]}_monopole`, `kubejs:${pair[1]}_quadrupole`])
      .id(`${octupoles.xyzId}_from_${pair[0]}`)
  })
})
