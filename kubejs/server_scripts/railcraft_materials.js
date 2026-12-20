// Removes every recipe that makes one of global.railcraftUnused, and its tags, so nothing
// asking for an ore or ingot tag finds it.

ServerEvents.recipes(event => {
  global.railcraftUnused.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })

  // Strengthened glass is made with saltpeter dust. It takes quartz instead.
  event.replaceInput({ output: /^railcraft:.*strengthened_glass$/ }, '#c:dusts/saltpeter', 'minecraft:quartz')

  // Void dust is made with ender dust. It takes Oritech's Enderic Compound instead, which
  // Oritech grinds from ender pearls.
  event.replaceInput({ output: 'railcraft:void_dust' }, '#c:dusts/ender_pearl', 'oritech:enderic_compound')
})

ServerEvents.tags('item', event => {
  global.railcraftUnused.forEach(id => event.removeAllTagsFrom(id))
})

// The ores and storage blocks are blocks too
ServerEvents.tags('block', event => {
  global.railcraftUnused.filter(id => /_ore$|_block$/.test(id)).forEach(id => event.removeAllTagsFrom(id))
})
