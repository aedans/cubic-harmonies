// Removes every recipe that makes one of global.railcraftUnused, and its tags, so nothing
// asking for an ore or ingot tag finds it. Recipes that smelt one of its ores or raw ores
// go too, since tin and zinc ingots stay. KubeJS can't edit a recipe with an empty tag in
// it, so the strengthened glass and void dust recipes that took saltpeter and ender dust
// are replaced in data/railcraft/recipe, with quartz and Enderic Compound.

ServerEvents.recipes(event => {
  global.railcraftUnused.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
  global.railcraftUnused.filter(id => /_ore$|_raw$/.test(id)).forEach(id => event.remove({ input: id }))

  // Railcraft's gunpowder is made from saltpeter, sulfur and charcoal dust
  event.remove({ id: 'minecraft:gunpowder' })
})

ServerEvents.tags('item', event => {
  global.railcraftUnused.forEach(id => event.removeAllTagsFrom(id))
})

// The ores and storage blocks are blocks too
ServerEvents.tags('block', event => {
  global.railcraftUnused.filter(id => /_ore$|_block$/.test(id)).forEach(id => event.removeAllTagsFrom(id))
})
