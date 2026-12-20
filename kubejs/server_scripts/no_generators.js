// Removes every recipe that makes one of global.generators.

ServerEvents.recipes(event => {
  // KubeJS can't read the output of some modded recipe types, like Sophisticated's tier
  // upgrades, so the recipe named after each item goes too
  global.generators.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })

  // KubeJS can't read the outputs of Oritech's machine recipes, so those go by id
  event.remove({ id: 'oritech:assembler/reactorplatingalt' })
  // Nor those of Railcraft's Rolling Machine
  event.remove({ id: 'railcraft:rolling/nickel_turbine_blade' })
  event.remove({ id: 'railcraft:rolling/steel_turbine_blade' })
})
