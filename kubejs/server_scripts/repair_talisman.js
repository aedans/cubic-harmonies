// The Repair Talisman is made with Mending Neurogel in place of its paper, so endless
// repair comes after Cognition's one-shot repairs.

ServerEvents.recipes(event => {
  event.replaceInput({ output: 'projecte:repair_talisman' }, 'minecraft:paper', 'cognition:mending_neurogel')
})
