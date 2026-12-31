// Items nothing in the pack gives a player, so they have no EMC. They're hidden from JEI in
// client_scripts/unobtainable.js, with every spawn egg. Items the pack removes are in the other lists,
// each with its reason (global.duplicates and so on).

global.unobtainable = [
  // Blocks and items only creative mode or commands give
  'ftblibrary:icon_item',
  'ftbquests:barrier',
  'ftbquests:custom_icon',
  'ftbquests:detector',
  'ftbquests:lootcrate',
  'ftbquests:missing_item',
  'ftbquests:stage_barrier',
  'minecraft:barrier',
  'minecraft:chain_command_block',
  'minecraft:command_block',
  'minecraft:command_block_minecart',
  'minecraft:debug_stick',
  'minecraft:jigsaw',
  'minecraft:knowledge_book',
  'minecraft:light',
  'minecraft:petrified_oak_slab',
  'minecraft:repeating_command_block',
  'minecraft:structure_block',
  'minecraft:structure_void',
  'oritech:creative_storage_block',
  'oritech:creative_tank_block',
  'railcraft:creative_locomotive',
  'sophisticatedbackpacks:infinity_upgrade',
  'sophisticatedbackpacks:sleeping_bag_preview',
  'sophisticatedbackpacks:survival_infinity_upgrade',
  'sophisticatedstorage:debug_tool',
  'sophisticatedstorage:inaccessible_slot',
  'sophisticatedstorage:infinity_upgrade',
  'sophisticatedstorage:survival_infinity_upgrade',
  // Made or found in the world, but drop something else or nothing, or can't be broken
  'justdirethings:goosoil_tier1',
  'justdirethings:goosoil_tier2',
  'justdirethings:goosoil_tier3',
  'justdirethings:goosoil_tier4',
  'minecraft:bedrock',
  'minecraft:end_portal_frame',
  'minecraft:farmland',
  'minecraft:frogspawn',
  'minecraft:infested_chiseled_stone_bricks',
  'minecraft:infested_cobblestone',
  'minecraft:infested_cracked_stone_bricks',
  'minecraft:infested_deepslate',
  'minecraft:infested_mossy_stone_bricks',
  'minecraft:infested_stone',
  'minecraft:infested_stone_bricks',
  'minecraft:spawner',
  'minecraft:trial_spawner',
  'minecraft:vault',
  'oritech:resource_node_coal',
  'oritech:resource_node_copper',
  'oritech:resource_node_diamond',
  'oritech:resource_node_emerald',
  'oritech:resource_node_gold',
  'oritech:resource_node_iron',
  'oritech:resource_node_lapis',
  'oritech:resource_node_nickel',
  'oritech:resource_node_platinum',
  'oritech:resource_node_redstone',
  'oritech:resource_node_uranium',
  // No recipe or drop here: evokers are gone, and with them totems; bundles are off,
  // since backpacks do their job; ProjectE's Tome is off in its config; PackagedAuto's parts are for AE2; and only Railcraft's removed Crusher made its cobblestones and slag
  'justdirethings:upgrade_deathprotection',
  'minecraft:bundle',
  'minecraft:player_head',
  'minecraft:totem_of_undying',
  'packagedauto:me_package_component',
  'packagedauto:packaging_provider',
  'projecte:tome',
  'railcraft:abyssal_cobblestone',
  'railcraft:quarried_cobblestone',
  'railcraft:slag',
]

// Bundles in 16 colors, and what a Copper Golem turns into. Vanilla Backport's config turns off its recipes for bundles, and
// building golems, which move items for free
global.colors.forEach(color => global.unobtainable.push(`minecraft:${color}_bundle`))
;['', 'exposed_', 'weathered_', 'oxidized_'].forEach(stage => global.unobtainable.push(
  `minecraft:${stage}copper_golem_statue`, `minecraft:waxed_${stage}copper_golem_statue`))

// Every item the pack hides. This file loads last, alphabetically, so the other lists are filled.
global.hiddenItems = global.unobtainable.concat(
  global.duplicates,
  global.noExperience,
  global.generators,
  global.storageControllerParts,
  global.villagers.items,
  global.wirelessEnergy,
  global.poweredRails,
  global.railcraftUnused,
  global.extendedCraftingUnused,
)

// Compress makes 8 levels of every plain block, hidden ones too. Not every id here exists.
const COMPRESS_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8]
global.hiddenCompressed = []
global.hiddenItems.forEach(id => {
  COMPRESS_LEVELS.forEach(level => global.hiddenCompressed.push(`compress:${id.replace(':', '/')}/${level}`))
})
