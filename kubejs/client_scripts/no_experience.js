// Hides global.noExperience from JEI.

RecipeViewerEvents.removeEntries('item', event => {
  global.noExperience.forEach(id => event.remove(id))
})
