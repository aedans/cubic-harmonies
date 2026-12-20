// Removes every recipe that makes one of global.noExperience, swaps them out of the
// recipes that used them, and takes them out of loot.

ServerEvents.recipes(event => {
  // Oritech's Arcane Catalyst took an enchanting table, and Pretty Pipes' Mod Filter
  // Modifier an anvil
  event.replaceInput({ output: 'oritech:enchantment_catalyst_block' }, 'minecraft:enchanting_table', 'minecraft:bookshelf')
  event.replaceInput({ output: 'prettypipes:mod_filter_modifier' }, 'minecraft:anvil', 'minecraft:iron_block')

  // KubeJS can't read the output of some modded recipe types, like Sophisticated's tier
  // upgrades, so the recipe named after each item goes too
  global.noExperience.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
})

LootJS.modifiers(event => {
  global.noExperience.forEach(id => {
    event.addTableModifier(/.*/).removeLoot(id)
  })
})
