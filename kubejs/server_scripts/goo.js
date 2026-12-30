// Just Dire Things' Goo past Tier 1 is the pack's first bulk gate. Tier 1 Goo, Ferricore
// and the Basic Auto Table are the tools to automate with and stay cheap; everything past
// them can ask for what those tools farm. Each tier keeps Just Dire Things' ingredients, compressed
// (Compress) where they can be farmed: blaze powder, then ender pearls and end stone, then sculk. A recipe's compressed blocks
// are all one level, since the levels look alike and each is nine times the last. Tier 2 takes two level-2 blocks of blaze powder, 1,458 in
// all, and plain blocks of nether wart and redstone: four at level 1 were cheaper to condense than to farm, and four at level 2
// would cost more than the Foundry after it. Dragon's breath, echo shards and shriekers
// don't scale, so they stay single. Level-3 sculk takes the Advanced Table, so Tier 4 comes after it, and a mob farm around a
// Sculk Catalyst makes sculk. Oritech's Assembler makes each from one of everything, about a
// quarter of what crafting takes, for scaling a goo line up later.
//
// Goo also dies half the times it makes an ore (goo_death_chance, config/justdirethings-server.toml),
// and takes one of its farmed ingredients to revive, so a goo line needs its farm to keep running.

const GOO_TIERS = [
  {
    tier: 2,
    corner: 'compress:kubejs/blaze_powder_block/2',
    otherCorner: 'minecraft:nether_wart_block',
    machineCorner: 'compress:kubejs/blaze_powder_block/1',
    side: 'minecraft:nether_wart_block',
    top: 'minecraft:redstone_block',
  },
  {
    tier: 3,
    corner: 'compress:kubejs/ender_pearl_block/2',
    side: 'minecraft:dragon_breath',
    top: 'compress:minecraft/end_stone/2',
  },
  {
    tier: 4,
    corner: 'compress:minecraft/sculk/3',
    side: 'minecraft:echo_shard',
    top: 'minecraft:sculk_shrieker',
  },
]
const GOO_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  GOO_TIERS.forEach(goo => {
    const id = `justdirethings:gooblock_tier${goo.tier}`
    const below = `justdirethings:gooblock_tier${goo.tier - 1}`
    event.remove({ id: id })
    event.shaped(id, ['btc', 'sgs', 'ctb'], { b: goo.corner, c: goo.otherCorner || goo.corner, t: goo.top, s: goo.side, g: below }).id(id)
    event.custom({
      type: 'oritech:assembler',
      ingredients: [below, goo.machineCorner || goo.corner, goo.side, goo.top].map(item => ({ item: item })),
      results: [{ id: id, count: 1 }],
      time: GOO_ASSEMBLER_TICKS,
    }).id(`cube:assembler/gooblock_tier${goo.tier}`)
  })
})
