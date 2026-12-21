// Hides global.extendedCraftingUnused from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.extendedCraftingUnused.forEach(id => event.remove(id))
})
