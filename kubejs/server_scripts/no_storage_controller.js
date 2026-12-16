// Removes every recipe that makes one of global.storageControllerParts.

ServerEvents.recipes(event => {
  // KubeJS can't read the output of some modded recipe types, like Sophisticated's tier
  // upgrades, so the recipe named after each item goes too
  global.storageControllerParts.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
})
