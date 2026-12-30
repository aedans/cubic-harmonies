// Every enchantment's books craft up to its usual highest level, each from the level below and one block that suits it, compressed
// (Compress) once more each level, so nine times as much. Level III takes the Basic Table to compress, IV the Advanced and V the Elite. That's
// little to a farm and hours of The Cube's FE to a condenser, so a better book means automating its block.
// They go on gear in a crafting grid (cube-tweaks). Past that level takes souls, in Oritech's Enchanter or Arcane Catalyst.
//
// Three of the enchantments are the pack's (data/cube/enchantment): like Smite, they add 2.5 damage a level against a few
// mobs: Frostbite against blazes, striders and magma cubes, Downpour against endermen, and Rounding against creepers and slimes. A Dark Matter Sword kills most mobs in two hits, and in one with the right one of these at level III, where
// Sharpness would take level XIV. So each farm wants a sword of its own.
//
// Left out: Mending, which takes XP, the curses, and Soul Stealer, which soul_shards.js makes.

// Each enchantment's block, its number of levels, and the compression its first level takes. No two may share a first step, since
// both start from a book. Blocks worth little EMC start a level or two higher, or condensing them would be cheap at any level.
const BOOK_BLOCKS = {
  'minecraft:sharpness': ['minecraft:quartz_block', 5],
  'minecraft:smite': ['minecraft:glowstone', 5],
  // Creosote comes from making coke
  'minecraft:bane_of_arthropods': ['railcraft:coal_coke_block', 5],
  // Rain weathers copper
  'cube:downpour': ['minecraft:raw_copper_block', 5],
  'cube:frostbite': ['oritech:nickel_block', 5],
  'cube:rounding': ['kubejs:gunpowder_block', 5],
  'minecraft:looting': ['minecraft:emerald_block', 3],
  'minecraft:sweeping_edge': ['justdirethings:ferricore_block', 3],
  'minecraft:fire_aspect': ['kubejs:blaze_powder_block', 2],
  'minecraft:knockback': ['minecraft:bone_block', 2],

  'minecraft:efficiency': ['minecraft:redstone_block', 5],
  'minecraft:fortune': ['minecraft:lapis_block', 3],
  'minecraft:silk_touch': ['kubejs:ender_pearl_block', 1, 1],
  'minecraft:unbreaking': ['oritech:steel_block', 3],

  'minecraft:protection': ['minecraft:iron_block', 4],
  'minecraft:fire_protection': ['minecraft:shroomlight', 4],
  'minecraft:blast_protection': ['minecraft:crying_obsidian', 4],
  'minecraft:projectile_protection': ['kubejs:shulker_shell_block', 4],
  'minecraft:thorns': ['minecraft:prismarine', 3],
  'minecraft:respiration': ['minecraft:dark_prismarine', 3],
  'minecraft:aqua_affinity': ['minecraft:sea_lantern', 1, 1],
  'minecraft:feather_falling': ['minecraft:bamboo_block', 4],
  'minecraft:depth_strider': ['minecraft:prismarine_bricks', 3],
  'minecraft:frost_walker': ['minecraft:blue_ice', 2, 2],
  'minecraft:soul_speed': ['minecraft:soul_sand', 3, 1],
  'minecraft:swift_sneak': ['minecraft:sculk', 3],

  'minecraft:power': ['projecte:alchemical_coal_block', 5],
  'minecraft:punch': ['minecraft:raw_iron_block', 2],
  'minecraft:flame': ['kubejs:blaze_powder_block', 1, 1],
  'minecraft:infinity': ['extendedcrafting:ender_ingot_block', 1],
  'minecraft:multishot': ['minecraft:redstone_block', 1, 1],
  'minecraft:piercing': ['minecraft:smooth_quartz', 4],
  'minecraft:quick_charge': ['oritech:biomass_block', 3],

  // Drowned carry tridents, and drop these
  'minecraft:impaling': ['kubejs:rotten_flesh_block', 5],
  'minecraft:loyalty': ['kubejs:ender_pearl_block', 3],
  'minecraft:riptide': ['minecraft:sea_lantern', 3],
  'minecraft:channeling': ['minecraft:raw_copper_block', 1, 1],
  'minecraft:density': ['minecraft:gold_block', 5],
  'minecraft:breach': ['extendedcrafting:black_iron_block', 4],
  'minecraft:wind_burst': ['extendedcrafting:luminessence_block', 3],

  'minecraft:lunge': ['extendedcrafting:redstone_ingot_block', 3],

  'railcraft:wrecking': ['oritech:raw_nickel_block', 5],
  'railcraft:implosion': ['minecraft:coal_block', 5],
  'railcraft:destruction': ['projecte:mobius_fuel_block', 3],
  'railcraft:smack': ['kubejs:wooden_tie_block', 4],

  'minecraft:luck_of_the_sea': ['minecraft:raw_gold_block', 3],
  'minecraft:lure': ['minecraft:stripped_bamboo_block', 3],
}

const bookOf = (enchantment, level) => level === 0 ? 'minecraft:book'
  : `minecraft:enchanted_book[stored_enchantments={levels:{"${enchantment}":${level}}}]`

const bookBlock = (block, compression) => compression === 0 ? block : `compress:${block.replace(':', '/')}/${compression}`

ServerEvents.recipes(event => {
  Object.keys(BOOK_BLOCKS).forEach(enchantment => {
    const [block, levels, firstCompression] = BOOK_BLOCKS[enchantment]
    for (let below = 0; below < levels; below++) {
      event.shapeless(bookOf(enchantment, below + 1), [bookOf(enchantment, below), bookBlock(block, (firstCompression || 0) + below)])
        .id(`cube:crafting/book/${enchantment.split(':')[1]}_${below + 1}`)
    }
  })
})
