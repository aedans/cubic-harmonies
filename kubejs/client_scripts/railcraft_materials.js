// Hides global.railcraftUnused from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.railcraftUnused.forEach(id => event.remove(id))
})
