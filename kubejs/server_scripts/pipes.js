// Every base pipe is a block of what it's made of on either side of a Strengthened Glass,
// making 2, and Oritech's Assembler makes 8 from the same. Networked pipes are made of
// silicon blocks, so more of them means more silicon. They also take a honeycomb, few enough to
// find or condense, since bees have no processing to automate. Classic Pipes'
// upgrade recipes stay: 8 pipes around a part make 8 fluid, advanced, inverted or networked
// pipes of another kind. Its other recipes, which made those pipes straight from materials,
// are removed, and so is the Flint Pipe (no_duplicates.js).
//
// The Request Pipe's part is an ender pearl, and the Recipe Pipe's is the Basic Auto Table.
//
// Oritech's Assembler also makes Strengthened Glass: 2 glass, a quartz and one of the hand
// recipe's metals (data/railcraft/recipe) make 6, as many as by hand, without its water bucket.

const PIPE_GLASS = '#railcraft:strengthened_glass'
const HONEYCOMB = 'minecraft:honeycomb'
const WOODS = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped']

// Each base pipe, by the recipe that makes it, and its block
const BASE_PIPES = WOODS.map(wood => ({ id: `classicpipes:${wood}_pipe`, block: `minecraft:${wood}_planks` })).concat([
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
  { id: 'classicpipes:routing_pipe', block: '#c:storage_blocks/silicon', part: HONEYCOMB },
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
  // In place of the removed Crafter
  { id: 'classicpipes:recipe_pipe', part: 'extendedcrafting:basic_auto_table' },
]

const STRENGTHENED_GLASS_METALS = ['iron', 'tin', 'nickel', 'invar', 'brass']

const assemblerIngredient = ingredient =>
  ingredient.startsWith('#') ? { tag: ingredient.substring(1) } : { item: ingredient }

ServerEvents.recipes(event => {
  MATERIAL_RECIPES.forEach(id => event.remove({ id: id }))

  NETWORKED_UPGRADES.forEach(upgrade => {
    event.remove({ output: upgrade.id })
    event.shaped(Item.of(upgrade.id, 8), ['OOO', 'OPO', 'OOO'], { O: '#classicpipes:pipes/networked', P: upgrade.part })
      .id(`cube:pipes/${upgrade.id.split(':')[1]}`)
  })

  STRENGTHENED_GLASS_METALS.forEach(metal => {
    event.custom({
      type: 'oritech:assembler',
      ingredients: [{ tag: 'c:glass_blocks' }, { tag: 'c:glass_blocks' }, { item: 'minecraft:quartz' }, { tag: `c:ingots/${metal}` }],
      results: [{ id: 'railcraft:white_strengthened_glass', count: 6 }],
      time: 48,
    }).id(`cube:assembler/strengthened_glass_${metal}`)
  })

  BASE_PIPES.forEach(pipe => {
    const name = pipe.id.split(':')[1]
    event.remove({ id: pipe.id })

    const pattern = pipe.part == null ? ['ABA'] : ['ABA', ' P ']
    const key = pipe.part == null ? { A: pipe.block, B: PIPE_GLASS } : { A: pipe.block, B: PIPE_GLASS, P: pipe.part }
    event.shaped(Item.of(pipe.id, 2), pattern, key).id(`cube:pipes/${name}`)

    const ingredients = [pipe.block, pipe.block, PIPE_GLASS].concat(pipe.part == null ? [] : [pipe.part])
    event.custom({
      type: 'oritech:assembler',
      ingredients: ingredients.map(assemblerIngredient),
      results: [{ id: pipe.id, count: 8 }],
      time: 48,
    }).id(`cube:assembler/${name}`)
  })
})
