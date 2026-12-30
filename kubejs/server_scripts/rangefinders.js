// Cube Tweaks' Rangefinders and their Tuner come without recipes. Each Rangefinder is a compass and
// one of Railcraft's Receiver Circuits, in raw ore. An Orest grows every ore, so it replaces Deep Drills, and
// platinum's Rejuvenation Catalysts, for good. Finding one takes both first: level-2 blocks of the raw ores that are only useful
// in bulk, 729 of each, and three blocks of raw platinum. The Nether Orest replaces mining the Nether, so its own takes quartz and
// gold.
//
// The Tuner is a lodestone in Magnetic Coils (steel and nickel) and the compressed obsidian that
// Nether 2's portal is built from. One tunes every Rangefinder, so there's no cheaper machine recipe.

const RANGEFINDERS = [
  {
    id: 'cube_tweaks:orest_rangefinder',
    pattern: ['IRC', 'PXP', 'GPN'],
    ores: {
      I: 'compress:minecraft/raw_iron_block/2',
      C: 'compress:minecraft/raw_copper_block/2',
      G: 'compress:minecraft/raw_gold_block/2',
      N: 'compress:oritech/raw_nickel_block/2',
      P: 'oritech:raw_platinum_block',
    },
  },
  {
    id: 'cube_tweaks:nether_orest_rangefinder',
    pattern: ['GRG', 'QXQ', 'GQG'],
    ores: { G: 'compress:minecraft/raw_gold_block/1', Q: 'compress:minecraft/quartz_block/2' },
  },
]
const RANGEFINDER_TUNER = 'cube_tweaks:rangefinder_tuner'

ServerEvents.recipes(event => {
  RANGEFINDERS.forEach(rangefinder => {
    event.shaped(rangefinder.id, rangefinder.pattern, Object.assign({
      R: 'railcraft:receiver_circuit',
      X: 'minecraft:compass',
    }, rangefinder.ores)).id(rangefinder.id)
  })

  event.shaped(RANGEFINDER_TUNER, ['OMO', 'MLM', 'OMO'], {
    O: 'compress:minecraft/obsidian/1',
    M: 'oritech:magnetic_coil',
    L: 'minecraft:lodestone',
  }).id(RANGEFINDER_TUNER)
})
