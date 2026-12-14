// Hides global.wirelessEnergy from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.wirelessEnergy.forEach(id => event.remove(id))
})
