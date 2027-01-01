// Storage blocks for mob drops, Iron's gems, Wooden Ties and goo, which have none, so they can be compressed (Compress) and asked for in
// bulk (server_scripts/goo.js, table_tiers.js). Their 9-to-1 recipes are in server_scripts/storage_blocks.js.
// Compress only takes plain blocks by itself, which KubeJS's aren't, so each is also named in
// config/compress-startup.toml.

global.storageBlocks = [
  { block: 'blaze_powder_block', name: 'Block of Blaze Powder', item: 'minecraft:blaze_powder', sound: 'sand' },
  { block: 'ender_pearl_block', name: 'Block of Ender Pearls', item: 'minecraft:ender_pearl', sound: 'glass' },
  { block: 'wooden_tie_block', name: 'Block of Wooden Ties', item: 'railcraft:wooden_tie', sound: 'wood' },
  { block: 'rotten_flesh_block', name: 'Block of Rotten Flesh', item: 'minecraft:rotten_flesh', sound: 'slime_block' },
  { block: 'gunpowder_block', name: 'Block of Gunpowder', item: 'minecraft:gunpowder', sound: 'sand' },
  { block: 'shulker_shell_block', name: 'Block of Shulker Shells', item: 'minecraft:shulker_shell', sound: 'stone' },
  // Goo has a block entity, which Compress can't take
  { block: 'packed_goo_tier1', name: 'Packed Primogel Goo', item: 'justdirethings:gooblock_tier1', sound: 'slime_block' },
  { block: 'packed_goo_tier2', name: 'Packed Blazebloom Goo', item: 'justdirethings:gooblock_tier2', sound: 'slime_block' },
  { block: 'ruby_block', name: 'Block of Ruby', item: 'irons_jewelry:ruby', sound: 'amethyst' },
  { block: 'sapphire_block', name: 'Block of Sapphire', item: 'irons_jewelry:sapphire', sound: 'amethyst' },
  { block: 'topaz_block', name: 'Block of Topaz', item: 'irons_jewelry:topaz', sound: 'amethyst' },
  { block: 'moonstone_block', name: 'Block of Moonstone', item: 'irons_jewelry:moonstone', sound: 'amethyst' },
  { block: 'peridot_block', name: 'Block of Peridot', item: 'irons_jewelry:peridot', sound: 'amethyst' },
  { block: 'onyx_block', name: 'Block of Onyx', item: 'irons_jewelry:onyx', sound: 'amethyst' },
  { block: 'garnet_block', name: 'Block of Garnet', item: 'irons_jewelry:garnet', sound: 'amethyst' },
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
