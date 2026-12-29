// Endermen drop ender pearls, and shulkers empty shulker boxes, in 16 colors. In the Advanced Table one of each color
// makes about four times what the same number does alone. Colors drop at very different rates, set by the world's seed so no
// guide can give them, and any two make one of a chosen color in the Assembler, so players balance their stock.
// Nothing else changes a color: dyeing and washing boxes are gone, and colors have no EMC, or condensing the rare ones
// would skip all of it (dump_missing_emc.js, config/ProjectE/mapping.toml).

// What drops the colors, how often, and what a set makes. `alone` gives a color's recipe when it's processed by itself
const COLOR_SETS = [
  {
    mob: 'minecraft:enderman', chance: 0.25, salt: 1, name: 'ender_pearl',
    item: color => `kubejs:${color}_ender_pearl`, set: { id: 'kubejs:ender_pearl_block', count: 7 }, alone: 'minecraft:ender_pearl',
  },
  {
    mob: 'minecraft:shulker', chance: 0.25, salt: 2, name: 'shulker_box',
    item: color => `minecraft:${color}_shulker_box`, set: { id: 'kubejs:shulker_shell_block', count: 7 }, alone: 'minecraft:shulker_shell',
  },
]
// How much more often the commonest color drops than the rarest
const COLOR_SPREAD = 8

const JavaRandom = Java.loadClass('java.util.Random')
const colorOdds = {}

// Each color's share of a mob's drops, adding up: the last is the total. The same for as long as the world lasts.
const oddsOf = (set, seed) => {
  const key = `${set.name} ${seed}`
  if (colorOdds[key] == null) {
    let random = new JavaRandom(seed)
    // The two mobs' orders come from different points in one sequence
    for (let skipped = 0; skipped < set.salt * global.colors.length; skipped++) random.nextInt()
    let order = global.colors.map(() => random.nextDouble())
    let total = 0
    colorOdds[key] = global.colors.map((_, index) => {
      const rank = order.filter(other => other < order[index]).length
      total += Math.pow(COLOR_SPREAD, rank / (global.colors.length - 1))
      return total
    })
  }
  return colorOdds[key]
}

const droppedColor = (set, level) => {
  const odds = oddsOf(set, level.getSeed())
  const roll = level.random.nextDouble() * odds[odds.length - 1]
  return global.colors[odds.findIndex(upTo => roll < upTo)]
}

LootJS.modifiers(event => {
  COLOR_SETS.forEach(set => {
    event.addEntityModifier(set.mob)
      .killedByPlayer()
      .randomChance(set.chance)
      .customAction((context, loot) => loot.addItem(Item.of(set.item(droppedColor(set, context.getLevel())))))
  })
})

ServerEvents.recipes(event => {
  event.remove({ id: 'minecraft:shulker_box_coloring' })

  // Only empty boxes, so nothing in one is lost
  const empty = id => id.endsWith('_shulker_box')
    ? { type: 'neoforge:components', items: id, components: { 'minecraft:container': [] } }
    : { item: id }

  COLOR_SETS.forEach(set => {
    const items = global.colors.map(set.item)
    event.custom({
      type: 'extendedcrafting:shapeless_table',
      tier: 2,
      ingredients: items.map(empty),
      result: set.set,
    }).id(`cube:advanced_table/${set.name}_set`)

    const any = { type: 'neoforge:compound', children: items.map(empty) }
    global.colors.forEach(color => event.custom({
      type: 'oritech:assembler',
      ingredients: [any, any, { tag: `c:dyes/${color}` }],
      results: [{ id: set.item(color), count: 1 }],
      time: 48,
    }).id(`cube:assembler/${color}_${set.name}`))

    event.custom({
      type: 'oritech:pulverizer',
      ingredients: [any],
      results: [{ id: set.alone, count: 1 }],
      time: 20,
    }).id(`cube:pulverizer/${set.name}_alone`)
  })
  event.shapeless('minecraft:ender_pearl', ['#cube:colored_ender_pearls']).id('cube:crafting/ender_pearl_from_color')
})
