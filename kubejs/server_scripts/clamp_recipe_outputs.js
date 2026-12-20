// Fits recipe outputs to the item's max stack size, since recipes with a larger result
// fail to load. Every recipe for an item that has one too large is divided by the same
// factor, so a recipe that made 16 where another made 8 still makes twice as many: rails
// from steel make 8 and from iron 4. Changes are logged to logs/kubejs/server.log.

const resultOf = json => {
  const result = json.get('result')
  if (result == null || !result.isJsonObject()) return null
  const idKey = result.has('id') ? 'id' : 'item'
  if (!result.has(idKey)) return null
  return {
    json: result,
    id: String(result.get(idKey).getAsString()),
    count: result.has('count') ? result.get('count').getAsInt() : 1,
  }
}

ServerEvents.recipes(event => {
  // The largest count any recipe makes of each item
  const largest = {}
  event.forEachRecipe({}, recipe => {
    const result = resultOf(recipe.json)
    if (result == null) return
    largest[result.id] = Math.max(largest[result.id] || 0, result.count)
  })

  // What each item's recipes are divided by, for items with a count over their max stack
  const factors = {}
  Object.keys(largest).forEach(id => {
    const max = Item.of(id).maxStackSize
    if (largest[id] > max) factors[id] = Math.ceil(largest[id] / max)
  })

  const scaled = []
  event.forEachRecipe({}, recipe => {
    const result = resultOf(recipe.json)
    if (result == null || !(result.id in factors)) return
    const count = Math.max(1, Math.round(result.count / factors[result.id]))
    if (count === result.count) return
    result.json.addProperty('count', count)
    recipe.save()
    scaled.push(`${recipe.getId()}: ${result.id} x${result.count} -> x${count}`)
  })

  console.info(`[clamp recipes] ${scaled.length} scaled`)
  scaled.sort().forEach(line => console.info(`[clamp recipes] ${line}`))
})
