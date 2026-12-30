// JEI pages for items that come from blocks in the world rather than recipes: water bottles on
// dirt, the Philosopher's Stone's transmutations and broken bee nests
// (data/minecraft/loot_table/blocks/bee_nest.json).

RecipeViewerEvents.addInformation('item', event => {
  event.add('minecraft:mud', ['Use a water bottle on dirt, coarse dirt or rooted dirt to turn it into mud.'])
  event.add(['minecraft:clay', 'minecraft:clay_ball'], ['Right-click mud with the Philosopher\'s Stone to turn it into clay.'])
  event.add('oritech:still_oil_bucket', [
    'Sneak and right-click oil with the Philosopher\'s Stone to clear it, for 100 FE a block.',
    'Only the source blocks cost FE. The oil flowing from them dries up by itself.',
    'Charge the stone to clear up to 9 by 9 by 9 blocks at once. You only pay for the oil in that area, but need enough FE for all of it.',
  ])
  event.add(['minecraft:honeycomb', 'minecraft:bee_nest'], [
    'Break a bee nest without Silk Touch for 1 honeycomb, 2 if it\'s half full of honey or 3 if it\'s full.',
    'An oak, birch or cherry sapling within 2 blocks of a flower always grows with a bee nest.',
    'Shears on a full beehive or nest also give 3.',
  ])
})
