// Every enchantment's books craft up to its usual highest level, each from the level below and something that suits it.
// They go on gear in a crafting grid (cube-tweaks). Past that level takes souls, in Oritech's Enchanter or Arcane Catalyst.
//
// Three of the enchantments are the pack's (data/cube/enchantment): like Smite, they add 2.5 damage a level against a few
// mobs: Frostbite against blazes, striders and magma cubes, Downpour against endermen, and Rounding against creepers and slimes. A Dark Matter Sword kills most mobs in two hits, and in one with the right one of these at level III, where
// Sharpness would take level XIV. So each farm wants a sword of its own.
//
// Left out: Mending, which takes XP, the curses, and Soul Stealer, which soul_shards.js makes.

// Each enchantment's material, and how many each level takes. No two may share a first step, since both start from a book
const BOOK_MATERIALS = {
  'minecraft:sharpness': ['minecraft:quartz_block', [1, 2, 3, 4, 5]],
  'minecraft:smite': ['minecraft:glowstone', [1, 2, 3, 4, 5]],
  'minecraft:bane_of_arthropods': ['minecraft:fermented_spider_eye', [1, 2, 3, 4, 5]],
  'cube:downpour': ['minecraft:pointed_dripstone', [2, 3, 4, 6, 8]],
  'cube:frostbite': ['minecraft:packed_ice', [1, 2, 3, 4, 5]],
  'cube:rounding': ['minecraft:slime_ball', [2, 3, 4, 6, 8]],
  'minecraft:looting': ['minecraft:emerald', [2, 4, 8]],
  'minecraft:sweeping_edge': ['justdirethings:ferricore_ingot', [2, 4, 8]],
  'minecraft:fire_aspect': ['minecraft:blaze_powder', [4, 8]],
  'minecraft:knockback': ['minecraft:piston', [2, 4]],

  'minecraft:efficiency': ['minecraft:redstone_block', [1, 2, 3, 4, 5]],
  'minecraft:fortune': ['minecraft:lapis_block', [2, 4, 8]],
  'minecraft:silk_touch': ['minecraft:string', [8]],
  'minecraft:unbreaking': ['minecraft:obsidian', [2, 4, 8]],

  'minecraft:protection': ['minecraft:iron_block', [1, 2, 3, 4]],
  'minecraft:fire_protection': ['minecraft:magma_cream', [1, 2, 3, 4]],
  'minecraft:blast_protection': ['minecraft:gunpowder', [2, 4, 6, 8]],
  'minecraft:projectile_protection': ['minecraft:leather', [2, 4, 6, 8]],
  'minecraft:thorns': ['minecraft:cactus', [2, 4, 8]],
  'minecraft:respiration': ['minecraft:pufferfish', [1, 2, 3]],
  'minecraft:aqua_affinity': ['minecraft:prismarine_crystals', [4]],
  'minecraft:feather_falling': ['minecraft:feather', [2, 4, 6, 8]],
  'minecraft:depth_strider': ['minecraft:prismarine_shard', [2, 4, 8]],
  'minecraft:frost_walker': ['minecraft:packed_ice', [2, 4]],
  'minecraft:soul_speed': ['minecraft:soul_sand', [2, 4, 8]],
  'minecraft:swift_sneak': ['minecraft:sculk', [2, 4, 8]],

  'minecraft:power': ['minecraft:flint', [2, 3, 4, 6, 8]],
  'minecraft:punch': ['minecraft:piston', [1, 2]],
  'minecraft:flame': ['minecraft:blaze_powder', [2]],
  'minecraft:infinity': ['minecraft:ender_eye', [4]],
  'minecraft:multishot': ['minecraft:arrow', [8]],
  'minecraft:piercing': ['minecraft:amethyst_shard', [1, 2, 3, 4]],
  'minecraft:quick_charge': ['minecraft:sugar', [2, 4, 8]],

  'minecraft:impaling': ['minecraft:prismarine_shard', [1, 2, 3, 4, 5]],
  'minecraft:loyalty': ['minecraft:lead', [1, 2, 3]],
  'minecraft:riptide': ['minecraft:prismarine_crystals', [2, 4, 8]],
  'minecraft:channeling': ['minecraft:lightning_rod', [2]],
  'minecraft:density': ['minecraft:gold_block', [1, 2, 3, 4, 5]],
  'minecraft:breach': ['minecraft:diamond', [1, 2, 3, 4]],
  'minecraft:wind_burst': ['minecraft:breeze_rod', [1, 2, 4]],

  'minecraft:lunge': ['minecraft:phantom_membrane', [1, 2, 4]],

  'railcraft:wrecking': ['oritech:steel_ingot', [2, 3, 4, 6, 8]],
  'railcraft:implosion': ['minecraft:gunpowder', [1, 2, 3, 4, 5]],
  'railcraft:destruction': ['minecraft:tnt', [1, 2, 4]],
  'railcraft:smack': ['minecraft:powered_rail', [1, 2, 3, 4]],

  'minecraft:luck_of_the_sea': ['minecraft:lily_pad', [1, 2, 4]],
  'minecraft:lure': ['minecraft:cod', [1, 2, 4]],
}

const bookOf = (enchantment, level) => level === 0 ? 'minecraft:book'
  : `minecraft:enchanted_book[stored_enchantments={levels:{"${enchantment}":${level}}}]`

ServerEvents.recipes(event => {
  Object.keys(BOOK_MATERIALS).forEach(enchantment => {
    const material = BOOK_MATERIALS[enchantment][0]
    BOOK_MATERIALS[enchantment][1].forEach((count, below) => {
      event.shapeless(bookOf(enchantment, below + 1), [bookOf(enchantment, below), `${count}x ${material}`])
        .id(`cube:crafting/book/${enchantment.split(':')[1]}_${below + 1}`)
    })
  })
})
