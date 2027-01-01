// Just Dire Things' Goo past Tier 1 is the pack's first bulk gate. Tier 1 Goo, Ferricore
// and the Basic Auto Table are the tools to automate with and stay cheap; everything past
// them can ask for what those tools farm. Tiers 2 and 3 take the goo below them in bulk, packed (startup_scripts/storage_blocks.js)
// and compressed (Compress), around Just Dire Things' own ingredients. Tier 2's 729 Tier 1 Goo are 1,458 rotten flesh, so its farm is
// zombies, beside The Cube. Oritech's Assembler makes Tier 2 from 9 Tier 1 Goo and a block of blaze powder, and Tier 3
// takes 81 Tier 2, so its farm is blazes. Making those by hand would multiply Tier 2's cost, so Tier 3 needs the Assembler, and has no
// recipe there of its own, since any cheaper one would skip the blazes.
// Tier 4 takes sculk, which a mob farm around a Sculk Catalyst makes. Dragon's breath, echo shards and shriekers
// don't scale, so they stay single. Level-3 sculk takes the Advanced Table, so Tier 4 comes after it. The Assembler's
// recipes for the others are for scaling a goo line up later.
//
// Goo also dies half the times it makes an ore (goo_death_chance, config/justdirethings-server.toml),
// and takes one of its farmed ingredients to revive, so a goo line needs its farm to keep running.

// Each tier's recipe by hand, with `below` in the middle, and the Assembler's ingredients if it makes it
const GOO_TIERS = [
  {
    tier: 2,
    below: 'compress:kubejs/packed_goo_tier1/2',
    corner: 'minecraft:blaze_powder',
    side: 'minecraft:nether_wart',
    top: 'minecraft:redstone',
    assembler: ['kubejs:packed_goo_tier1', 'kubejs:blaze_powder_block', 'minecraft:nether_wart_block', 'minecraft:redstone_block'],
  },
  {
    tier: 3,
    below: 'compress:kubejs/packed_goo_tier2/1',
    corner: 'minecraft:ender_pearl',
    side: 'minecraft:dragon_breath',
    top: 'minecraft:end_stone',
  },
  {
    tier: 4,
    below: 'justdirethings:gooblock_tier3',
    corner: 'compress:minecraft/sculk/3',
    side: 'minecraft:echo_shard',
    top: 'minecraft:sculk_shrieker',
    assembler: ['justdirethings:gooblock_tier3', 'compress:minecraft/sculk/3', 'minecraft:echo_shard', 'minecraft:sculk_shrieker'],
  },
]
const GOO_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  GOO_TIERS.forEach(goo => {
    const id = `justdirethings:gooblock_tier${goo.tier}`
    event.remove({ id: id })
    event.shaped(id, ['ctc', 'sgs', 'ctc'], { c: goo.corner, t: goo.top, s: goo.side, g: goo.below }).id(id)
    if (goo.assembler == null) return
    event.custom({
      type: 'oritech:assembler',
      ingredients: goo.assembler.map(item => ({ item: item })),
      results: [{ id: id, count: 1 }],
      time: GOO_ASSEMBLER_TICKS,
    }).id(`cube:assembler/gooblock_tier${goo.tier}`)
  })
})
