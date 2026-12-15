// Hides global.villagers.items from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.villagers.items.forEach(id => event.remove(id))
})
