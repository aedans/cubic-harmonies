// Items that store, move, make or spend XP. There's no XP in the pack: No Experience keeps
// every player at 0, so nothing drops orbs, Mending never repairs, and the enchanting table
// and anvils do nothing. Books go on gear in a crafting grid (cube-tweaks), and enchanting goes through
// Oritech's Enchanter and Arcane Catalyst, which spend souls. Their recipes are removed in server_scripts/no_experience.js, which
// also takes them out of recipes that used them and out of loot, and they're hidden from
// JEI in client_scripts/no_experience.js.

global.noExperience = [
  'minecraft:enchanting_table',
  'minecraft:anvil',
  'minecraft:chipped_anvil',
  'minecraft:damaged_anvil',
  'railcraft:steel_anvil',
  'railcraft:chipped_steel_anvil',
  'railcraft:damaged_steel_anvil',
  'minecraft:experience_bottle',
  'projecte:mind_stone',
  'justdirethings:experienceholder',
  'justdirethings:xp_fluid_bucket',
  'sophisticatedcore:xp_bucket',
  'sophisticatedbackpacks:xp_pump_upgrade',
  'sophisticatedstorage:xp_pump_upgrade',
  'sophisticatedbackpacks:anvil_upgrade',
]
