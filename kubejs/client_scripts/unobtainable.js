// Hides global.unobtainable, spawn eggs and the compressed levels of every hidden block from JEI
// (startup_scripts/unobtainable.js).

const UnobtainableItems = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM

RecipeViewerEvents.removeEntries('item', event => {
  global.unobtainable.forEach(id => event.remove(id))
  const compressed = {}
  global.hiddenCompressed.forEach(id => { compressed[id] = true })
  UnobtainableItems.keySet().toArray().map(key => String(key))
    .filter(id => id.endsWith('_spawn_egg') || compressed[id])
    .forEach(id => event.remove(id))
})
