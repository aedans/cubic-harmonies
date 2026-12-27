// Analog Redstone Suite's Redstone Booster has a recipe type of its own, which JEI can't show and
// ProjectE can't price. This is the same recipe as an ordinary one: redstone around a Swiftness II potion.

ServerEvents.recipes(event => {
  const id = 'arss:redstone_booster'
  event.remove({ id: id })
  event.custom({
    type: 'minecraft:crafting_shaped',
    category: 'redstone',
    pattern: ['rrr', 'rpr', 'rrr'],
    key: {
      r: { item: 'minecraft:redstone' },
      p: {
        type: 'neoforge:components',
        items: 'minecraft:potion',
        components: { 'minecraft:potion_contents': { potion: 'minecraft:strong_swiftness' } },
      },
    },
    result: { id: id, count: 1 },
  }).id(id)
})
