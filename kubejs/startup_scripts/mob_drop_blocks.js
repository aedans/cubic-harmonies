// Storage blocks for mob drops that have none, so they can be compressed (Compress) and asked for in
// bulk (server_scripts/goo.js). Their 9-to-1 recipes are in server_scripts/mob_drop_blocks.js.
// Compress only takes plain blocks by itself, which KubeJS's aren't, so each is also named in
// config/compress-startup.toml.

global.mobDropBlocks = [
  { block: 'blaze_powder_block', name: 'Block of Blaze Powder', drop: 'minecraft:blaze_powder', sound: 'sand' },
  { block: 'ender_pearl_block', name: 'Block of Ender Pearls', drop: 'minecraft:ender_pearl', sound: 'glass' },
]

StartupEvents.registry('block', event => {
  global.mobDropBlocks.forEach(entry => {
    event.create(entry.block)
      .displayName(entry.name)
      .soundType(entry.sound)
      .hardness(1)
      .resistance(3)
  })
})
