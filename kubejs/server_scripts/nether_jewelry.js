// Nether mobs drop Iron's Gems 'n Jewelry when a player or a Clicker kills them. Each mob has metals and gems of its own,
// and deeper nethers add better metals and drop more pieces. The Uncrafting Table takes a piece apart into its metal and gems for a lot of
// FE, the same for any piece, and the Precision Uncrafter, made from a block of every gem, for a quarter of it.
//
// A metal is rarer the more its pieces are worth, so every metal is worth about the same EMC a kill.
// Each level of Looting adds a third of the chance, so Looting III doubles it.

// The nethers in each depth, and the chance of a piece a kill there without Looting
const NETHER_DEPTHS = [
  { name: 'shallow', chance: 0.02, nethers: ['minecraft:the_nether', 'nether_cubed:nether_2', 'nether_cubed:nether_3'] },
  { name: 'middle', chance: 0.03, nethers: ['nether_cubed:nether_4', 'nether_cubed:nether_5', 'nether_cubed:nether_6'] },
  { name: 'deep', chance: 0.05, nethers: ['nether_cubed:nether_7', 'nether_cubed:nether_8', 'nether_cubed:nether_9'] },
]

// Each metal's EMC, rounded. Loot is read before ProjectE knows any, and only the odds depend on these.
const JEWELRY_METALS = {
  'irons_jewelry:copper': 130, 'irons_jewelry:iron': 260, 'cube:ferricore': 800, 'cube:nickel': 1000, 'cube:black_iron': 1100,
  'cube:steel': 1800, 'irons_jewelry:gold': 2000, 'cube:redstone': 3400, 'irons_jewelry:platinum': 4100, 'cube:biosteel': 4200,
  'cube:tin': 4800, 'cube:zinc': 4800, 'cube:invar': 5100, 'cube:blazegold': 5400, 'cube:energite': 6900, 'irons_jewelry:brass': 20000,
  'irons_jewelry:bronze': 20000, 'cube:electrum': 27000, 'irons_jewelry:netherite': 57000, 'cube:adamant': 113000,
  'cube:eclipse_alloy': 148000, 'cube:prometheum': 809000, 'cube:duratium': 969000,
}
// An average piece takes about 5 metal and 2 gems at 2,048
const METAL_IN_PIECE = 5
const GEMS_IN_PIECE = 4000
// The odds of a copper piece, so that Duratium's still round to a whole number
const TOP_WEIGHT = 5000000

// What each mob's pieces are made of, by the depth each metal and gem first appears at. A Magma Cube splits into many to
// kill, so each drops fewer. Piglins have only two gems at first, one of them amethyst,
// though the first comes sooner from a diamond (budding_amethyst.js).
const JEWELRY_MOBS = [
  {
    mobs: ['minecraft:blaze'], share: 1,
    metals: [['irons_jewelry:copper', 'irons_jewelry:gold', 'irons_jewelry:brass'], ['cube:blazegold', 'cube:electrum'], ['cube:energite', 'cube:prometheum']],
    gems: [['irons_jewelry:ruby', 'irons_jewelry:topaz'], [], ['cube:fluxite']],
  },
  {
    mobs: ['minecraft:wither_skeleton'], share: 1,
    metals: [['irons_jewelry:iron', 'cube:black_iron', 'cube:steel'], ['irons_jewelry:netherite'], ['cube:adamant', 'cube:duratium', 'cube:eclipse_alloy']],
    gems: [['irons_jewelry:onyx', 'irons_jewelry:garnet'], [], ['cube:time_crystal']],
  },
  {
    mobs: ['minecraft:ghast'], share: 3,
    metals: [['cube:tin', 'cube:zinc', 'cube:nickel'], ['irons_jewelry:platinum'], []],
    gems: [['irons_jewelry:moonstone', 'irons_jewelry:sapphire'], ['irons_jewelry:diamond'], ['cube:celestigem']],
  },
  {
    mobs: ['minecraft:magma_cube'], share: 0.25,
    metals: [['irons_jewelry:copper', 'irons_jewelry:bronze', 'cube:redstone'], ['cube:invar', 'cube:ferricore'], ['cube:biosteel']],
    gems: [['irons_jewelry:peridot', 'irons_jewelry:garnet'], [], []],
  },
  {
    mobs: ['minecraft:piglin', 'minecraft:piglin_brute', 'minecraft:zombified_piglin'], share: 1, patterns: ['irons_jewelry:piglin_signet_ring'],
    metals: [['irons_jewelry:gold', 'irons_jewelry:iron', 'cube:redstone'], ['irons_jewelry:platinum'], ['cube:electrum']],
    gems: [['cube:quartz', 'irons_jewelry:amethyst'], ['irons_jewelry:emerald'], []],
  },
]
const LOOTED_PATTERNS = ['irons_jewelry:simple_band', 'irons_jewelry:gemset_ring', 'irons_jewelry:simple_chain', 'irons_jewelry:simple_amulet',
  'irons_jewelry:amulet_of_protection', 'irons_jewelry:superior_gemset_ring', 'irons_jewelry:tearstone_ring', 'irons_jewelry:barbed_band',
  'irons_jewelry:rhinestone_amulet', 'irons_jewelry:improved_gemset_ring', 'irons_jewelry:sharpshooter_loop', 'irons_jewelry:stalwart_ring',
  'irons_jewelry:haggler_ring']
// Three rings to a necklace
const PIECE_SHAPES = { 'irons_jewelry:ring': 3, 'irons_jewelry:necklace': 1 }

const LOOTING_BONUS = 1 / 3
const jewelryChance = chance => ({
  condition: 'minecraft:random_chance_with_enchanted_bonus',
  enchantment: 'minecraft:looting',
  unenchanted_chance: chance,
  enchanted_chance: { type: 'minecraft:linear', base: chance * (1 + LOOTING_BONUS), per_level_above_first: chance * LOOTING_BONUS },
})

const upToDepth = (byDepth, depth) => byDepth.slice(0, depth + 1).reduce((all, some) => all.concat(some), [])
const jewelryTable = (mob, depth) => `cube:jewelry/${mob.mobs[0].split(':')[1]}/${NETHER_DEPTHS[depth].name}`

ServerEvents.generateData('after_mods', event => {
  JEWELRY_MOBS.forEach(mob => NETHER_DEPTHS.forEach((_, depth) => {
    const patterns = LOOTED_PATTERNS.concat(mob.patterns || [])
    const entries = []
    upToDepth(mob.metals, depth).forEach(metal => Object.keys(PIECE_SHAPES).forEach(shape => entries.push({
      type: 'minecraft:item',
      name: shape,
      weight: Math.max(1, Math.round(PIECE_SHAPES[shape] * TOP_WEIGHT / (METAL_IN_PIECE * JEWELRY_METALS[metal] + GEMS_IN_PIECE))),
      functions: [{
        function: 'irons_jewelry:generate_jewelry',
        patterns: patterns,
        materials: { 'irons_jewelry:metal': [metal], 'irons_jewelry:gem': upToDepth(mob.gems, depth) },
      }],
    })))
    event.json(jewelryTable(mob, depth).replace(':', ':loot_table/'), { type: 'minecraft:generic', pools: [{ rolls: 1, entries: entries }] })
  }))
})

LootJS.modifiers(event => {
  JEWELRY_MOBS.forEach(mob => NETHER_DEPTHS.forEach((depth, index) => {
    event.addEntityModifier(mob.mobs)
      .matchDimension(depth.nethers)
      .killedByPlayer()
      .matchCustomCondition(jewelryChance(depth.chance * mob.share))
      .addLoot(LootEntry.reference(jewelryTable(mob, index)))
  }))
})

ServerEvents.recipes(event => {
  event.shaped('cube_tweaks:uncrafting_table', ['BDB', 'NCN', 'NNN'], {
    B: 'kubejs:blaze_powder_block',
    D: '#c:storage_blocks/diamond',
    N: 'minecraft:red_nether_bricks',
    C: 'minecraft:crafting_table',
  }).id('cube:crafting/uncrafting_table')
  event.shaped('cube_tweaks:precision_uncrafter', ['RSO', 'YUG', 'PMF'], {
    R: 'kubejs:ruby_block',
    S: 'kubejs:sapphire_block',
    O: 'kubejs:topaz_block',
    Y: 'kubejs:onyx_block',
    G: 'kubejs:garnet_block',
    P: 'kubejs:peridot_block',
    M: 'kubejs:moonstone_block',
    U: 'cube_tweaks:uncrafting_table',
    F: 'oritech:processing_unit',
  }).id('cube:crafting/precision_uncrafter')
})
