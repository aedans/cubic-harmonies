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

  // Nor those of Railcraft's Rolling Machine
  const RAILCRAFT_ROLLED = ['wire', 'charge_spool_large', 'charge_spool_small', 'electric_rail', 'copper_electric_rail', 'brass_electrode', 'bronze_electrode',
    'carbon_electrode', 'copper_electrode', 'gold_electrode', 'invar_electrode', 'iron_electrode', 'lead_electrode',
    'nickel_electrode', 'silver_electrode', 'steel_electrode', 'tin_electrode', 'zinc_electrode']
  RAILCRAFT_ROLLED.forEach(name => event.remove({ id: `railcraft:rolling/${name}` }))

  // Oritech's Charger is made with an Energy Pipe. It takes an Electrum Ingot instead, since
  // Energy Pipes are cheap here (energy_pipe.js).
  event.replaceInput({ output: 'oritech:charger_block' }, 'oritech:energy_pipe', '#c:ingots/electrum')

  // The Superconductor is also in the Overcharged Crystal, Machine Core 7, Drone Port,
  // Shrinker and particle accelerator recipes. They take a Flux Gate instead, the part
  // Superconductors are assembled around.
  event.replaceInput({}, 'oritech:superconductor', 'oritech:flux_gate')
})
