// Extended Crafting's Advanced, Elite and Ultimate Tables are each crafted in the table below
// them, filling its grid. Their own recipes were a block of gold, diamond or emerald and
// components, cheap once the deeper nethers and the Foundry give plenty of both. Each now asks
// for the mods' parts at the point the table should arrive:
//   - Advanced (crafted in the Basic Table): Fluxite from the Enderic Laser and the Assembler's
//     Processing Units, so it comes after batteries, about when The Cube's FE starts limiting builds. It
//     crafts the dipole tier (the_cube_harmonics_dipoles.js).
//   - Elite (in the Advanced Table): Dark Matter, Energite from the Foundry, Flux Gates,
//     Celestigem and the Atomic Forge's Advanced Computing Engines. It crafts the quadrupole tier (the_cube_harmonics_quadrupoles.js).
//   - Ultimate (in the Elite Table): Red Matter, Eclipse Alloy blocks (enough that Tier 4 Goo is cheaper than
//     condensing them), Adamant, Nether Stars, and the
//     Atomic Forge's Super AI Chips and Heisenberg Compensators. It
//     crafts the post-game octupole tier (the_cube_harmonics_octupoles.js).
// Each also takes level-2 compressed blocks (729 ingots each) of something the player should be
// automating by then (Black Iron and Ender Ingots, then Blazegold from Tier 2 Goo, then Celestigem
// from Tier 3), and compressed blocks of what everyday tech is made from (INGREDIENTS.md): bronze and
// Wooden Ties, and what an overworld mob farm drops (rotten flesh and gunpowder), then brass, plastic, soul sand and Biosteel (crops), then Fluxite, level-3
// steel, obsidian and bones. Most take farms Rejuvenation Catalysts can't replace (rejuvenation_catalyst.js).
// The Elite Table's Honeycomb Block is a single one, since bees have no processing to automate. Each also takes the table below it, or its Auto Table, as Extended Crafting's did. Besides
// these, the tables gate Compress's levels and so the deeper nethers (compress_tiers.js).

const tableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }

// Each table, the tier it's crafted in, and its recipe
const TABLE_RECIPES = [
  {
    id: 'extendedcrafting:advanced_table',
    tier: 1,
    pattern: ['LPE', 'WTF', 'RBG'],
    key: {
      R: 'compress:kubejs/rotten_flesh_block/2',
      G: 'compress:kubejs/gunpowder_block/2',
      B: 'compress:railcraft/bronze_block/1',
      W: 'compress:kubejs/wooden_tie_block/1',
      F: 'oritech:fluxite_block',
      P: 'oritech:processing_unit',
      L: 'compress:extendedcrafting/black_iron_block/2',
      E: 'compress:extendedcrafting/ender_ingot_block/2',
    },
    below: ['extendedcrafting:basic_table', 'extendedcrafting:basic_auto_table'],
  },
  {
    id: 'extendedcrafting:elite_table',
    tier: 2,
    pattern: ['CDKDC', 'HGFGS', 'EFTFE', 'BGFGP', 'CDODC'],
    key: {
      C: 'oritech:advanced_computing_engine',
      K: 'extendedcrafting:elite_catalyst',
      D: 'projecte:dark_matter',
      E: 'compress:justdirethings/blazegold_block/2',
      B: 'compress:railcraft/brass_block/2',
      P: 'compress:oritech/plastic_block/1',
      H: 'minecraft:honeycomb_block',
      S: 'compress:minecraft/soul_sand/3',
      O: 'compress:oritech/biosteel_block/2',
      G: 'justdirethings:celestigem',
      F: 'oritech:flux_gate',
    },
    below: ['extendedcrafting:advanced_table', 'extendedcrafting:advanced_auto_table'],
  },
  {
    id: 'extendedcrafting:ultimate_table',
    tier: 3,
    pattern: ['UEAOAEU', 'ESRKRSE', 'ARNHNRA', 'XKSTSKY', 'ARNHNRA', 'ESRKRSE', 'UEAZAEU'],
    key: {
      U: 'oritech:super_ai_chip',
      H: 'compress:justdirethings/celestigem_block/2',
      X: 'compress:oritech/fluxite_block/1',
      Y: 'compress:oritech/steel_block/3',
      O: 'compress:minecraft/obsidian/3',
      Z: 'compress:minecraft/bone_block/3',
      K: 'extendedcrafting:ultimate_catalyst',
      R: 'projecte:red_matter',
      E: 'justdirethings:eclipsealloy_block',
      A: 'oritech:adamant_ingot',
      S: 'oritech:reinforced_carbon_sheet',
      N: 'minecraft:nether_star',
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
