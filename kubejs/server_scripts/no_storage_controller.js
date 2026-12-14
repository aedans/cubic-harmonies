// Removes every recipe that makes one of global.storageControllerParts.

ServerEvents.recipes(event => {
  global.storageControllerParts.forEach(id => event.remove({ output: id }))
})
