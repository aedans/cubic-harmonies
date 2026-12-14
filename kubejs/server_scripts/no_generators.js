// Removes every recipe that makes one of global.generators.

ServerEvents.recipes(event => {
  global.generators.forEach(id => event.remove({ output: id }))
})
