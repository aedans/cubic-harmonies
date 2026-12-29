// Recipes that take a wooden chest take each of Sophisticated Storage's wood types by name. JEI
// tells its chests apart by wood type, so it can't fill a recipe with an oak chest when the
// recipe only shows the plain one. Sophisticated Storage's own recipes are left alone, but its
// Backpacks' aren't. This runs after the scripts that add chest recipes, since they load in
// name order.

const WOODEN_CHEST_TYPES = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'mangrove', 'cherry', 'bamboo', 'crimson', 'warped',
  // Vanilla Backport's, which Sophisticated Storage tints the color of their planks
  'minecraft:pale_oak', 'minecraft:poplar']

ServerEvents.recipes(event => {
  const chests = Ingredient.of(WOODEN_CHEST_TYPES.map(wood => Item.of(`sophisticatedstorage:chest[sophisticatedstorage:wood_type="${wood}"]`)))
  const filter = { not: [{ mod: 'sophisticatedstorage' }, { mod: 'sophisticatedstorageinmotion' }] }
  event.replaceInput(filter, '#c:chests/wooden', chests)
  event.replaceInput(filter, 'sophisticatedstorage:chest', chests)
})
