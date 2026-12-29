// Artisan Scrolls, which teach Iron's Gems 'n Jewelry's patterns, craft from what each piece is about. Jewelers sold
// them, and the pack has no villagers, so chest loot was the only other way to learn one.
// The Ring of Haggling, a trade discount, is the Ring of Reach here (data/irons_jewelry/irons_jewelry/pattern).

const PATTERN_SCROLLS = {
  haggler_ring: ['minecraft:emerald_block', 'minecraft:amethyst_shard'],
  improved_gemset_ring: ['minecraft:amethyst_shard', 'minecraft:diamond'],
  sharpshooter_loop: ['minecraft:spectral_arrow', 'minecraft:diamond'],
  stalwart_ring: ['minecraft:turtle_scute', 'minecraft:diamond'],
  piglin_signet_ring: ['minecraft:gilded_blackstone', 'minecraft:gilded_blackstone', 'minecraft:gilded_blackstone', 'minecraft:gilded_blackstone'],
  superior_gemset_ring: ['minecraft:diamond', 'irons_jewelry:ruby', 'irons_jewelry:sapphire'],
  tearstone_ring: ['minecraft:ghast_tear', 'irons_jewelry:moonstone', 'irons_jewelry:onyx'],
  amulet_of_protection: ['minecraft:turtle_scute', 'minecraft:diamond', 'irons_jewelry:garnet'],
  barbed_band: ['minecraft:cactus', 'irons_jewelry:topaz', 'irons_jewelry:garnet'],
  bane_ring: ['minecraft:wither_skeleton_skull', 'irons_jewelry:onyx'],
  rhinestone_amulet: ['irons_jewelry:ruby', 'irons_jewelry:topaz', 'irons_jewelry:peridot'],
}

ServerEvents.recipes(event => {
  Object.keys(PATTERN_SCROLLS).forEach(pattern => {
    event.custom({
      type: 'minecraft:crafting_shapeless',
      category: 'misc',
      ingredients: ['minecraft:paper'].concat(PATTERN_SCROLLS[pattern]).map(id => ({ item: id })),
      result: {
        id: 'irons_jewelry:recipe',
        count: 1,
        components: { 'irons_jewelry:stored_pattern': `irons_jewelry:${pattern}` },
      },
    }).id(`cube:crafting/scroll/${pattern}`)
  })
})
