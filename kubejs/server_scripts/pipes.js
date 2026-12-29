// Every base pipe is a block of what it's made of on either side of a Strengthened Glass. A
// crafting grid makes 1 from that, or 2 wooden ones, to start with, and Extended Crafting's Basic Table makes 8.
// So long lines take a Basic Auto Table, which comes well before the Assembler and leaves it other parts to make.
// cube-tweaks prices pipes at the crafting grid's recipe, so condensing them costs that too. Networked pipes are made of
// four silicon blocks, so more of them means more silicon, which is cheap only from quartz blocks in a Pulverizer: that line
// is their gate (quartz dust's EMC, data/cube/pe_custom_conversions/cube.json). They also take a honeycomb, few enough to
// find or condense, since bees have no processing to automate. Classic Pipes'
// upgrade recipes stay: 8 pipes around a part make 8 fluid, advanced, inverted or networked
// pipes of another kind. Its other recipes, which made those pipes straight from materials,
// are removed, and so is the Flint Pipe (no_duplicates.js).
//
// The Request Pipe's part is an ender pearl. The Recipe Pipe, which crafts on request, comes a step after the pipes that
// keep things in stock, so players build stocked lines first: one takes two Basic Auto Tables by hand, and Oritech's
// Assembler makes two from one.
//
// The Pipe Slicer takes an iron pipe and an ender pearl in place of a Request Pipe, since it's a tool a player needs one
// of, and networked pipes are dear by hand.
//
// The Basic Table also makes Strengthened Glass: 2 glass, a quartz and one of the hand
// recipe's metals (data/railcraft/recipe) make 6, as many as by hand, without its water bucket.

const PIPE_GLASS = '#railcraft:strengthened_glass'
const BASIC_TABLE_TIER = 1
const HONEYCOMB = 'minecraft:honeycomb'
const WOODS = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped']
// Vanilla Backport's woods, whose pipes are Cube Tweaks'
const ADDED_WOODS = ['pale_oak', 'poplar']
const woodenPipe = (mod, wood) => ({ id: `${mod}:${wood}_pipe`, block: `minecraft:${wood}_planks`, byHand: 2 })

// Each base pipe, by the recipe that makes it, and its block
const BASE_PIPES = WOODS.map(wood => woodenPipe('classicpipes', wood)).concat(ADDED_WOODS.map(wood => woodenPipe('cube_tweaks', wood)), [
  { id: 'classicpipes:bone_pipe', block: 'minecraft:bone_block' },
  { id: 'classicpipes:brick_pipe', block: 'minecraft:bricks' },
  { id: 'classicpipes:nether_brick_pipe', block: 'minecraft:nether_bricks' },
  { id: 'classicpipes:obsidian_pipe', block: 'minecraft:obsidian' },
  { id: 'classicpipes:copper_pipe', block: '#c:storage_blocks/copper' },
  { id: 'classicpipes:iron_pipe', block: '#c:storage_blocks/iron' },
  { id: 'classicpipes:golden_pipe', block: '#c:storage_blocks/gold' },
  { id: 'classicpipes:lapis_pipe', block: '#c:storage_blocks/lapis' },
  { id: 'classicpipes:diamond_pipe', block: '#c:storage_blocks/diamond' },
  { id: 'cube_tweaks:quartz_pipe', block: 'minecraft:quartz_block' },
  { id: 'classicpipes:routing_pipe', block: '#c:storage_blocks/silicon', part: HONEYCOMB, pattern: ['ABA', 'APA'] },
])

// Recipes that made a pipe from materials, not from other pipes
const MATERIAL_RECIPES = WOODS.concat(['copper', 'iron', 'lapis', 'diamond', 'brick', 'nether_brick', 'obsidian'])
  .map(pipe => `${pipe}_fluid_pipe_a`)
  .concat(['advanced_copper_pipe_a', 'inverted_copper_pipe_a'])
  .concat(['provider', 'request', 'stocking', 'storage', 'matching', 'recipe'].map(pipe => `${pipe}_pipe_a`))
  .map(path => `classicpipes:${path}`)

// Networked pipes with a part of their own: 8 networked pipes around `part` make 8
const NETWORKED_UPGRADES = [
  { id: 'classicpipes:request_pipe', part: '#c:ender_pearls' },
]
const RECIPE_PIPE = 'classicpipes:recipe_pipe'
// In place of the removed Crafter
const RECIPE_PIPE_PART = 'extendedcrafting:basic_auto_table'
const RECIPE_PIPE_ASSEMBLER_TICKS = 96

const STRENGTHENED_GLASS_METALS = ['iron', 'tin', 'nickel', 'invar', 'brass']

const pipeIngredient = ingredient =>
  ingredient.startsWith('#') ? { tag: ingredient.substring(1) } : { item: ingredient }

ServerEvents.recipes(event => {
  MATERIAL_RECIPES.forEach(id => event.remove({ id: id }))

  NETWORKED_UPGRADES.forEach(upgrade => {
    event.remove({ output: upgrade.id })
    event.shaped(Item.of(upgrade.id, 8), ['OOO', 'OPO', 'OOO'], { O: '#classicpipes:pipes/networked', P: upgrade.part })
      .id(`cube:pipes/${upgrade.id.split(':')[1]}`)
  })

  // As Classic Pipes makes its other fluid pipes
  ADDED_WOODS.forEach(wood => event.shaped(Item.of(`cube_tweaks:${wood}_fluid_pipe`, 8), ['PPP', 'PHP', 'PPP'], {
    P: `cube_tweaks:${wood}_pipe`,
    H: HONEYCOMB,
  }).id(`cube:pipes/${wood}_fluid_pipe`))

  event.remove({ id: 'classicpipes:pipe_slicer' })
  event.shaped('classicpipes:pipe_slicer', ['QEQ', ' P ', ' S '], {
    Q: 'minecraft:quartz',
    E: '#c:ender_pearls',
    P: 'classicpipes:iron_pipe',
    S: 'minecraft:stick',
  }).id('classicpipes:pipe_slicer')

  event.remove({ output: RECIPE_PIPE })
  event.shaped(RECIPE_PIPE, ['TPT'], { T: RECIPE_PIPE_PART, P: '#classicpipes:pipes/networked' }).id('cube:pipes/recipe_pipe')
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ tag: 'classicpipes:pipes/networked' }, { item: RECIPE_PIPE_PART }],
    results: [{ id: RECIPE_PIPE, count: 2 }],
    time: RECIPE_PIPE_ASSEMBLER_TICKS,
  }).id('cube:assembler/recipe_pipe')

  STRENGTHENED_GLASS_METALS.forEach(metal => {
    event.custom({
      type: 'extendedcrafting:shapeless_table',
      tier: BASIC_TABLE_TIER,
      ingredients: [{ tag: 'c:glass_blocks' }, { tag: 'c:glass_blocks' }, { item: 'minecraft:quartz' }, { tag: `c:ingots/${metal}` }],
      result: { id: 'railcraft:white_strengthened_glass', count: 6 },
    }).id(`cube:basic_table/strengthened_glass_${metal}`)
  })

  BASE_PIPES.forEach(pipe => {
    const name = pipe.id.split(':')[1]
    event.remove({ id: pipe.id })

    const pattern = pipe.pattern || ['ABA']
    const key = pipe.part == null ? { A: pipe.block, B: PIPE_GLASS } : { A: pipe.block, B: PIPE_GLASS, P: pipe.part }
    event.shaped(Item.of(pipe.id, pipe.byHand || 1), pattern, key).id(`cube:pipes/${name}`)

    const tableKey = {}
    Object.keys(key).forEach(symbol => { tableKey[symbol] = pipeIngredient(key[symbol]) })
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: BASIC_TABLE_TIER,
      pattern: pattern,
      key: tableKey,
      result: { id: pipe.id, count: 8 },
    }).id(`cube:basic_table/${name}`)
  })
})
