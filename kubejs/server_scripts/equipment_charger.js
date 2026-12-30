// Oritech's Equipment Charger only saves carrying a battery to charge gear from, so it's cheap: Oritech's own recipe, with its
// Energy Pipes, and an observer in place of a dispenser (startup_scripts/no_duplicates.js), as in the Advanced Dropper. Its
// second recipe took a Processing Unit in place of the redstone, which is worth far more.

ServerEvents.recipes(event => {
  event.remove({ output: 'oritech:charger_block' })
  event.shaped('oritech:charger_block', ['SOS', 'ERE', 'CCC'], {
    S: '#c:ingots/steel',
    O: 'minecraft:observer',
    E: 'oritech:energy_pipe',
    R: '#c:storage_blocks/redstone',
    C: '#c:chests/wooden',
  }).id('oritech:crafting/charger')
})
