// Hides global.poweredRails from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.poweredRails.forEach(id => event.remove(id))
})
