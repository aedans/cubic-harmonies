// Hides global.storageControllerParts from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.storageControllerParts.forEach(id => event.remove(id))
})
