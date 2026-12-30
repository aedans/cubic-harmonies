// Cube Tweaks' Rejuvenation Catalyst is crafted in Extended Crafting's Advanced Table, from 9 TNT
// inside a ring of 16 Repair Talismans, in place of a Nova Catalyst and 8 talismans in a crafting
// table. A catalyst regrows ore, wood and sand for little work, so the table makes players
// automate ore with Oritech's machines first, and each catalyst takes farmed sand and gunpowder.
//
// Platinum is what they're for. Its ore generates deep down and its resource node is gone (oritech_machines.js), so after the first few
// ingots a catalyst at bedrock is the efficient way to it, about 25 ore each time, and the Elite Table is the first thing to take it in
// bulk. For every other ore a catalyst costs far more FE than a Deep Drill.
//
// Late on, oil makes them in bulk: Oritech's Centrifuge, with a Fluid Addon, turns one talisman into a
// catalyst in turbofuel, which is diesel and fluxite and stands in for all the TNT. That skips the
// table, but the Centrifuge, its addon and the Refinery take automated ore just the same. Its EMC
// stays the table's price, fixed in data/cube/pe_custom_conversions/cube.json.

const ADVANCED_TABLE_TIER = 2
const CATALYST_CENTRIFUGE_TICKS = 100
// Half of what one fluxite makes
const CATALYST_TURBOFUEL_MB = 500

ServerEvents.recipes(event => {
  event.remove({ id: 'cube_tweaks:rejuvenation_catalyst' })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: ADVANCED_TABLE_TIER,
    pattern: ['TTTTT', 'TNNNT', 'TNNNT', 'TNNNT', 'TTTTT'],
    key: { T: { item: 'projecte:repair_talisman' }, N: { item: 'minecraft:tnt' } },
    result: { id: 'cube_tweaks:rejuvenation_catalyst' },
  }).id('cube_tweaks:rejuvenation_catalyst')

  event.custom({
    type: 'oritech:centrifuge_fluid',
    fluidInput: { fluid: '#c:turbofuel', amount: CATALYST_TURBOFUEL_MB },
    ingredients: [{ item: 'projecte:repair_talisman' }],
    results: [{ id: 'cube_tweaks:rejuvenation_catalyst', count: 1 }],
    time: CATALYST_CENTRIFUGE_TICKS,
  }).id('cube:centrifuge/rejuvenation_catalyst')
})
