// Removes every recipe that makes one of global.generators.

ServerEvents.recipes(event => {
  global.generators.forEach(id => event.remove({ output: id }))

  // KubeJS can't read the outputs of Oritech's machine recipes, so those go by id
  event.remove({ id: 'oritech:assembler/reactorplatingalt' })
})
