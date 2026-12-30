// Nothing else aims Oritech's Enderic Laser, so its Target Designator comes with it: no Processing Units, which take an
// Assembler, and no Electrum. That made it cost twice what the laser does.

ServerEvents.recipes(event => {
  event.remove({ output: 'oritech:target_designator' })
  event.shaped('oritech:target_designator', [' P ', ' O ', 'S S'], {
    P: 'minecraft:ender_pearl',
    O: 'minecraft:observer',
    S: '#c:ingots/steel',
  }).id('oritech:crafting/designator')
})
