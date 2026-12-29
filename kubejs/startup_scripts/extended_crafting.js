// Extended Crafting's items the pack has no use for. Only its tables, auto tables and the
// materials they're built from stay (black iron, luminessence, redstone and ender ingots, and
// the components for each tier, and the Elite and Ultimate Catalysts). Combination Crafting, Quantum Compression,
// Singularities and the Ender and Flux Crafters are off in config/extendedcrafting-common.toml;
// nothing else in the pack takes what they made, crystaltine and the ultimate ingot included.
// These items' recipes are removed in server_scripts/extended_crafting.js, and they're hidden
// from JEI in client_scripts/extended_crafting.js.

global.extendedCraftingUnused = [
  // Combination Crafting
  'extendedcrafting:crafting_core',
  'extendedcrafting:pedestal',
  // Quantum Compression
  'extendedcrafting:compressor',
  'extendedcrafting:singularity',
  'extendedcrafting:ultimate_singularity',
  // Only the Crafting Core and Compressor took it
  'extendedcrafting:frame',
  // Ender Crafting
  'extendedcrafting:ender_crafter',
  'extendedcrafting:auto_ender_crafter',
  'extendedcrafting:ender_alternator',
  'extendedcrafting:ender_star',
  'extendedcrafting:ender_star_block',
  'extendedcrafting:enhanced_ender_ingot',
  'extendedcrafting:enhanced_ender_ingot_block',
  'extendedcrafting:enhanced_ender_nugget',
  'extendedcrafting:enhanced_ender_component',
  'extendedcrafting:enhanced_ender_catalyst',
  // Flux Crafting
  'extendedcrafting:flux_crafter',
  'extendedcrafting:auto_flux_crafter',
  'extendedcrafting:flux_alternator',
  'extendedcrafting:flux_star',
  'extendedcrafting:flux_star_block',
  'extendedcrafting:enhanced_redstone_ingot',
  'extendedcrafting:enhanced_redstone_ingot_block',
  'extendedcrafting:enhanced_redstone_nugget',
  'extendedcrafting:enhanced_redstone_component',
  'extendedcrafting:enhanced_redstone_catalyst',
  // The Auto Tables took Crystaltine Components; they take Ender Components now
  // (server_scripts/auto_tables.js)
  'extendedcrafting:crystaltine_ingot',
  'extendedcrafting:crystaltine_block',
  'extendedcrafting:crystaltine_nugget',
  'extendedcrafting:crystaltine_component',
  'extendedcrafting:crystaltine_catalyst',
  'extendedcrafting:the_ultimate_ingot',
  'extendedcrafting:the_ultimate_block',
  'extendedcrafting:the_ultimate_nugget',
  'extendedcrafting:the_ultimate_component',
  'extendedcrafting:the_ultimate_catalyst',
  // Nothing takes these four
  'extendedcrafting:basic_catalyst',
  'extendedcrafting:advanced_catalyst',
  'extendedcrafting:redstone_catalyst',
  'extendedcrafting:ender_catalyst',
  // A tool for writing recipes
  'extendedcrafting:recipe_maker',
]
