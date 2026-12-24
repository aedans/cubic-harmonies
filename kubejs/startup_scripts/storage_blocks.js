// Storage blocks for mob drops and Wooden Ties, which have none, so they can be compressed (Compress) and asked for in
// bulk (server_scripts/goo.js, table_tiers.js). Their 9-to-1 recipes are in server_scripts/storage_blocks.js.
// Compress only takes plain blocks by itself, which KubeJS's aren't, so each is also named in
// config/compress-startup.toml.

global.storageBlocks = [
  { block: 'blaze_powder_block', name: 'Block of Blaze Powder', item: 'minecraft:blaze_powder', sound: 'sand' },
  { block: 'ender_pearl_block', name: 'Block of Ender Pearls', item: 'minecraft:ender_pearl', sound: 'glass' },
  { block: 'wooden_tie_block', name: 'Block of Wooden Ties', item: 'railcraft:wooden_tie', sound: 'wood' },
]

StartupEvents.registry('block', event => {
  global.storageBlocks.forEach(entry => {
    event.create(entry.block)
      .displayName(entry.name)
      .soundType(entry.sound)
      .hardness(1)
      .resistance(3)
  })
})
