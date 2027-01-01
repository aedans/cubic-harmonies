// Oritech's Centrifuge steams creosote out of compressed logs in water, for FE. Railcraft's Coke Oven makes it for free but slowly,
// 250 mB from a log in 15 seconds, and leaves charcoal. This makes 400 mB from each of nine logs in a second, so Wooden Ties and
// quenching (alloys.js) can outgrow a wall of ovens. The first Deep Drill comes before the Centrifuge, so it still takes ovens.
// Wooden Ties' EMC is fixed at what oven creosote makes them (data/cube/pe_custom_conversions/cube.json), or this would lower it.

const COMPRESSED_LOGS = 'cube:compressed_logs'
const CREOSOTE_FROM_LOGS_MB = 3600
const CREOSOTE_WATER_MB = 250
const CREOSOTE_TICKS = 20

ServerEvents.tags('item', event => {
  event.add(COMPRESSED_LOGS, /^compress:minecraft\/\w+_(log|wood|stem|hyphae)\/1$/)
  event.remove(COMPRESSED_LOGS, 'compress:minecraft/mushroom_stem/1')
})

ServerEvents.recipes(event => {
  event.custom({
    type: 'oritech:centrifuge_fluid',
    fluidInput: { fluid: 'minecraft:water', amount: CREOSOTE_WATER_MB },
    fluidOutputs: [{ fluid: 'railcraft:creosote', amount: CREOSOTE_FROM_LOGS_MB }],
    ingredients: [{ tag: COMPRESSED_LOGS }],
    results: [],
    time: CREOSOTE_TICKS,
  }).id('cube:centrifuge/creosote_from_logs')
})
