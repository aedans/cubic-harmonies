// ProjectNova's Rejuvenation Catalyst is crafted in Extended Crafting's Advanced Table, from 9 TNT
// inside a ring of 16 Repair Talismans, in place of a Nova Catalyst and 8 talismans in a crafting
// table. A catalyst regrows ore, wood and sand for little work, so the table makes players
// automate ore with Oritech's machines first, and each catalyst takes farmed sand and gunpowder.

const ADVANCED_TABLE_TIER = 2

ServerEvents.recipes(event => {
  event.remove({ id: 'projectnova:rejuvenation_catalyst' })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: ADVANCED_TABLE_TIER,
    pattern: ['TTTTT', 'TNNNT', 'TNNNT', 'TNNNT', 'TTTTT'],
    key: { T: { item: 'projecte:repair_talisman' }, N: { item: 'minecraft:tnt' } },
    result: { id: 'projectnova:rejuvenation_catalyst' },
  }).id('projectnova:rejuvenation_catalyst')
})
