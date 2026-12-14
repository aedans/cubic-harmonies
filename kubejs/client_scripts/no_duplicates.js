// Hides global.duplicates from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.duplicates.forEach(id => event.remove(id))
})
