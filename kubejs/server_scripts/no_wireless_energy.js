// Removes every recipe that makes one of global.wirelessEnergy.

ServerEvents.recipes(event => {
  global.wirelessEnergy.forEach(id => event.remove({ output: id }))
})
