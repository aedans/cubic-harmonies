// Just Dire Things' Goo past Tier 1 is the pack's first bulk gate. Tier 1 Goo, Ferricore
// and the Basic Auto Table are the tools to automate with and stay cheap; everything past
// them can ask for what those tools farm. Each tier keeps Just Dire Things' ingredients, compressed
// (Compress) one level more each time where they can be farmed: blaze powder, nether wart and
// redstone, then ender pearls and end stone, then sculk. Tier 2 takes two levels of blaze powder, 1,620 in all: at level 1
// alone, 324 were cheaper to condense than to farm, and at level 2 alone it would cost more than the Foundry after it. Dragon's breath, echo shards and shriekers
// don't scale, so they stay single. Level-3 sculk takes the Advanced Table, so Tier 4 comes after it, and a mob farm around a
// Sculk Catalyst makes sculk. Oritech's Assembler makes each from one of everything, about a
// quarter of what crafting takes, for scaling a goo line up later.
//
// Goo also dies half the times it makes an ore (goo_death_chance, config/justdirethings-server.toml),
// and takes one of its farmed ingredients to revive, so a goo line needs its farm to keep running.

const GOO_TIERS = [
  {
    tier: 2,
    corner: 'compress:kubejs/blaze_powder_block/1',
    bulkCorner: 'compress:kubejs/blaze_powder_block/2',
    side: 'compress:minecraft/nether_wart_block/1',
    top: 'compress:minecraft/redstone_block/1',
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
    event.shaped(id, ['btc', 'sgs', 'ctb'], { b: goo.bulkCorner || goo.corner, c: goo.corner, t: goo.top, s: goo.side, g: below }).id(id)
    event.custom({
      type: 'oritech:assembler',
      ingredients: [below, goo.corner, goo.side, goo.top].map(item => ({ item: item })),
      results: [{ id: id, count: 1 }],
      time: GOO_ASSEMBLER_TICKS,
    }).id(`cube:assembler/gooblock_tier${goo.tier}`)
  })
})
