// Removes every recipe that makes one of global.poweredRails, and takes them out of loot.

ServerEvents.recipes(event => {
  global.poweredRails.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
})

LootJS.modifiers(event => {
  global.poweredRails.forEach(id => {
    event.addTableModifier(/.*chests.*/).removeLoot(id)
  })
})
