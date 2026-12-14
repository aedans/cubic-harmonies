// Hides global.generators from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.generators.forEach(id => event.remove(id))
})
