// Hides global.speedModules from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.speedModules.forEach(id => event.remove(id))
})
