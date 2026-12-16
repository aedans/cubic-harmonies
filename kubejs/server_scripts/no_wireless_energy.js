// Removes every recipe that makes one of global.wirelessEnergy.

ServerEvents.recipes(event => {
  // KubeJS can't read the output of some modded recipe types, like Sophisticated's tier
  // upgrades, so the recipe named after each item goes too
  global.wirelessEnergy.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })

  // KubeJS can't read the outputs of Oritech's machine recipes, so those go by id
  event.remove({ id: 'oritech:assembler/superconductor' })

  // Oritech's Charger is made with an Energy Pipe. It takes the Electrum Ingot the pipe
  // is made from instead.
  event.replaceInput({ output: 'oritech:charger_block' }, 'oritech:energy_pipe', '#c:ingots/electrum')

  // The Superconductor is also in the Overcharged Crystal, Machine Core 7, Drone Port,
  // Shrinker and particle accelerator recipes. They take a Flux Gate instead, the part
  // Superconductors are assembled around.
  event.replaceInput({}, 'oritech:superconductor', 'oritech:flux_gate')
})
