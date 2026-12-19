// Villagers, illagers and raids. Trading turned cheap crops into emeralds, which ProjectE
// values far above them, and sold enchanted books and gear, and villagers made iron golem
// farms, all without FE. Illagers go with them, along with the pillager outposts and
// woodland mansions they live in, which data/minecraft/tags/worldgen/biome/has_structure
// gives no biomes. The mobs are stopped and raids and patrols turned off in
// server_scripts/no_villagers.js, and their spawn eggs are hidden from JEI in
// client_scripts/no_villagers.js. Every mob below has an empty loot table in
// data/minecraft/loot_table/entities, so none show as a mob drop.

global.villagers = {
  mobs: [
    'minecraft:villager',
    'minecraft:zombie_villager',
    'minecraft:wandering_trader',
    'minecraft:pillager',
    'minecraft:vindicator',
    'minecraft:evoker',
    'minecraft:illusioner',
    'minecraft:ravager',
    // Vexes are only summoned by Evokers
    'minecraft:vex',
  ],
  items: [
    'minecraft:villager_spawn_egg',
    'minecraft:zombie_villager_spawn_egg',
    'minecraft:wandering_trader_spawn_egg',
    'minecraft:pillager_spawn_egg',
    'minecraft:vindicator_spawn_egg',
    'minecraft:evoker_spawn_egg',
    'minecraft:ravager_spawn_egg',
    'minecraft:vex_spawn_egg',
  ],
}
