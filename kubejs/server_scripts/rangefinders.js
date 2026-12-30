// Cube Tweaks' Rangefinders and their Tuner come without recipes. Rangefinders are crafted in Extended Crafting's Elite Table, a
// table after the Rejuvenation Catalyst they replace (rejuvenation_catalyst.js), each a compass and Railcraft's Receiver Circuits in raw ore. An Orest grows every ore, so it replaces Deep Drills, and
// platinum's Rejuvenation Catalysts, for good. Finding one takes both first: nine level-2 blocks of each raw ore that's only useful
// in bulk, 6,561 ore of each, and eight blocks of raw platinum. A drill's ore is 50 FE and condensing one far more, so this much makes
// waiting on a condenser take over ten times as long as drilling. The Nether Orest replaces mining the Nether, so its own takes level-2 quartz and
// gold. Each one's ores are all one level, since the levels look alike.
//
// The Tuner is a lodestone in Magnetic Coils (steel and nickel) and the compressed obsidian that
// Nether 2's portal is built from. One tunes every Rangefinder, so there's no cheaper machine recipe.

const ELITE_TABLE_TIER = 3
const RANGEFINDERS = [
  {
    id: 'cube_tweaks:orest_rangefinder',
    pattern: ['IIIPCCC', 'IIIPCCC', 'IIIRCCC', 'PPRXRPP', 'GGGRNNN', 'GGGPNNN', 'GGGPNNN'],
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
    ores: { G: 'compress:minecraft/raw_gold_block/2', Q: 'compress:minecraft/quartz_block/2' },
  },
]
const RANGEFINDER_TUNER = 'cube_tweaks:rangefinder_tuner'

ServerEvents.recipes(event => {
  RANGEFINDERS.forEach(rangefinder => {
    const key = { R: { item: 'railcraft:receiver_circuit' }, X: { item: 'minecraft:compass' } }
    Object.keys(rangefinder.ores).forEach(symbol => { key[symbol] = { item: rangefinder.ores[symbol] } })
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: ELITE_TABLE_TIER,
      pattern: rangefinder.pattern,
      key: key,
      result: { id: rangefinder.id },
    }).id(rangefinder.id)
  })

  event.shaped(RANGEFINDER_TUNER, ['OMO', 'MLM', 'OMO'], {
    O: 'compress:minecraft/obsidian/1',
    M: 'oritech:magnetic_coil',
    L: 'minecraft:lodestone',
  }).id(RANGEFINDER_TUNER)
})
