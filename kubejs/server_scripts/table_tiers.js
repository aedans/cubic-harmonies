// Extended Crafting's Advanced, Elite and Ultimate Tables are each crafted in the table below
// them, filling its grid. Their own recipes were a block of gold, diamond or emerald and
// components, cheap once the deeper nethers and the Foundry give plenty of both. Each now asks
// for the mods' parts at the point the table should arrive:
//   - Advanced (crafted in the Basic Table): Fluxite from the Enderic Laser and the Assembler's
//     Processing Units, so it comes after batteries, about when The Cube's FE starts limiting builds. It
//     crafts the dipole tier (the_cube_harmonics_dipoles.js).
//   - Elite (in the Advanced Table): Dark Matter, Flux Gates and the Atomic Forge's Advanced
//     Computing Engines. It crafts the quadrupole tier (the_cube_harmonics_quadrupoles.js).
//   - Ultimate (in the Elite Table): Red Matter, Eclipse Alloy (enough that Tier 4 Goo is cheaper than
//     condensing it), Adamant, Nether Stars, and the
//     Atomic Forge's Super AI Chips and Heisenberg Compensators. It
//     crafts the post-game octupole tier (the_cube_harmonics_octupoles.js).
// Each also takes every resource in its tier, as compressed blocks (INGREDIENTS.md, Which gate takes what), in amounts that need
// automation but not a perfect factory: about 1, 4 and 5 hours of The Cube's FE at what it makes by then, for a factory
// nobody has optimized, and a quarter of that for the best one (PRICING.md, Goals). What there is to build has to be worth building, so the
// FE is spread over what players can improve: mob drops (herding and swords), alloys (the Foundry and Chiller) and
// Oritech's machines (Efficiency Addons). Goo is limited by time more than FE, so it stays low. New content adds ways to make
// these, never another ingredient.
// Platinum has no resource node, so it's what Rejuvenation Catalysts are for (rejuvenation_catalyst.js).
// The Elite Table's Honeycomb Block is a single one, since bees have no processing to automate. Each also takes the table below it, or its Auto Table, as Extended Crafting's did. Besides
// these, the tables gate Compress's levels and so the deeper nethers (compress_tiers.js).

const tableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }

// Each table, the tier it's crafted in, and its recipe
const TABLE_RECIPES = [
  {
    id: 'extendedcrafting:advanced_table',
    tier: 1,
    pattern: ['EPI', 'WTF', 'RBG'],
    key: {
      E: 'compress:extendedcrafting/ender_ingot_block/2',
      P: 'oritech:processing_unit',
      I: 'compress:railcraft/invar_block/2',
      W: 'compress:kubejs/wooden_tie_block/1',
      F: 'oritech:fluxite_block',
      R: 'compress:kubejs/rotten_flesh_block/2',
      B: 'compress:railcraft/bronze_block/1',
      G: 'compress:kubejs/gunpowder_block/2',
    },
    below: ['extendedcrafting:basic_table', 'extendedcrafting:basic_auto_table'],
  },
  {
    id: 'extendedcrafting:elite_table',
    tier: 2,
    pattern: ['RGKGR', 'ZYCYB', 'XPTEO', 'SLFDN', 'QVHWU'],
    key: {
      R: 'compress:kubejs/rotten_flesh_block/3',
      G: 'compress:kubejs/gunpowder_block/3',
      Y: 'compress:kubejs/blaze_powder_block/3',
      E: 'compress:kubejs/ender_pearl_block/3',
      O: 'compress:minecraft/bone_block/3',
      K: 'extendedcrafting:elite_catalyst',
      C: 'oritech:advanced_computing_engine',
      F: 'oritech:flux_gate',
      H: 'minecraft:honeycomb_block',
      Z: 'compress:railcraft/brass_block/2',
      B: 'compress:railcraft/bronze_block/2',
      X: 'compress:oritech/biosteel_block/2',
      P: 'compress:oritech/plastic_block/2',
      S: 'compress:oritech/silicon_block/2',
      L: 'compress:extendedcrafting/luminessence_block/3',
      D: 'compress:projecte/dark_matter_block/2',
      N: 'compress:minecraft/soul_sand/3',
      Q: 'compress:oritech/electrum_block/2',
      V: 'compress:oritech/nickel_block/3',
      W: 'compress:oritech/platinum_block/1',
      U: 'compress:justdirethings/blazegold_block/2',
    },
    below: ['extendedcrafting:advanced_table', 'extendedcrafting:advanced_auto_table'],
  },
  {
    id: 'extendedcrafting:ultimate_table',
    tier: 3,
    pattern: ['UZERESU', 'ZFPKPBI', 'EDCXCDE', 'AKQTQKA', 'EDCVCDE', 'IBPKPFZ', 'UGEREYU'],
    key: {
      U: 'oritech:super_ai_chip',
      K: 'extendedcrafting:ultimate_catalyst',
      R: 'projecte:red_matter_block',
      E: 'oritech:adamant_ingot',
      A: 'minecraft:nether_star',
      D: 'oritech:reinforced_carbon_sheet',
      C: 'compress:justdirethings/celestigem_block/2',
      Q: 'compress:justdirethings/eclipsealloy_block/1',
      Z: 'compress:railcraft/brass_block/2',
      I: 'compress:railcraft/bronze_block/2',
      X: 'compress:oritech/plastic_block/3',
      V: 'compress:oritech/silicon_block/3',
      P: 'compress:oritech/biosteel_block/2',
      F: 'compress:oritech/platinum_block/2',
      B: 'compress:oritech/energite_block/1',
      S: 'compress:minecraft/sculk/3',
      G: 'compress:kubejs/gunpowder_block/4',
      Y: 'compress:kubejs/blaze_powder_block/4',
    },
    below: ['extendedcrafting:elite_table', 'extendedcrafting:elite_auto_table'],
  },
]

ServerEvents.recipes(event => {
  TABLE_RECIPES.forEach(table => {
    event.remove({ id: table.id })
    const key = { T: table.below.map(tableIngredient) }
    Object.keys(table.key).forEach(symbol => { key[symbol] = tableIngredient(table.key[symbol]) })
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: table.tier,
      pattern: table.pattern,
      key: key,
      result: { id: table.id },
    }).id(table.id)
  })
})
