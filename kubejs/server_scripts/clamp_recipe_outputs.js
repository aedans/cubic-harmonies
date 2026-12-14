// Clamps recipe output counts to the item's max stack size, since recipes
// with a larger result fail to load. Changes are logged to logs/kubejs/server.log.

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
  const clamped = []

  event.forEachRecipe({}, recipe => {
    const result = resultOf(recipe.json)
    if (result == null) return
    const max = Item.of(result.id).maxStackSize
    if (result.count <= max) return
    result.json.addProperty('count', max)
    recipe.save()
    clamped.push(`${recipe.getId()}: ${result.id} x${result.count} -> x${max}`)
  })

  console.info(`[clamp recipes] ${clamped.length} clamped`)
  clamped.sort().forEach(line => console.info(`[clamp recipes] ${line}`))
})
