// Railcraft's materials the pack has no use or source for. Its ores don't generate
// (data/railcraft/neoforge/biome_modifier), and its Crusher is gone, so silver, lead,
// sulfur, saltpeter and firestone have no source, and neither do the dusts only the Crusher
// made. Oritech's nickel stands in for Railcraft's. Tin and zinc come only as byproducts of
// Oritech's raw gold and copper processing (data/oritech/recipe), as nuggets, so their ores
// and raw ores go too. Oritech's steel ingot and block stand in for Railcraft's, and
// Railcraft's Blast Furnace and steel nugget recipes make Oritech's
// (data/railcraft/recipe). These items' recipes and tags are removed in
// server_scripts/railcraft_materials.js, so the Orest leaves them out too, and they're
// hidden from JEI in client_scripts/railcraft_materials.js.

global.railcraftUnused = [
  'railcraft:silver_ore',
  'railcraft:deepslate_silver_ore',
  'railcraft:silver_raw',
  'railcraft:silver_ingot',
  'railcraft:silver_nugget',
  'railcraft:silver_block',
  'railcraft:silver_plate',
  'railcraft:silver_gear',
  'railcraft:lead_ore',
  'railcraft:deepslate_lead_ore',
  'railcraft:lead_raw',
  'railcraft:lead_ingot',
  'railcraft:lead_nugget',
  'railcraft:lead_block',
  'railcraft:lead_plate',
  'railcraft:lead_gear',
  'railcraft:sulfur_ore',
  'railcraft:deepslate_sulfur_ore',
  'railcraft:sulfur_dust',
  'railcraft:saltpeter_ore',
  'railcraft:saltpeter_dust',
  'railcraft:firestone_ore',
  'railcraft:raw_firestone',
  'railcraft:cut_firestone',
  'railcraft:refined_firestone',
  'railcraft:cracked_firestone',
  // Oritech's raw gold and copper processing
  'railcraft:tin_ore',
  'railcraft:deepslate_tin_ore',
  'railcraft:zinc_ore',
  'railcraft:deepslate_zinc_ore',
  'railcraft:tin_raw',
  'railcraft:zinc_raw',
  // Oritech's nickel
  'railcraft:nickel_ore',
  'railcraft:deepslate_nickel_ore',
  'railcraft:nickel_raw',
  'railcraft:nickel_ingot',
  'railcraft:nickel_nugget',
  'railcraft:nickel_block',
  // Oritech's steel
  'railcraft:steel_ingot',
  'railcraft:steel_block',
  // The Crusher's. Oritech makes coal dust and, for the Void Chest, Enderic Compound from
  // ender pearls, which void dust takes in place of ender dust (data/railcraft/recipe); its
  // Pulverizer and Fragmentor make Railcraft's obsidian dust (data/ultracube/recipe/oritech).
  'railcraft:coal_dust',
  'railcraft:charcoal_dust',
  'railcraft:ender_dust',
  'railcraft:crushed_obsidian',
]
