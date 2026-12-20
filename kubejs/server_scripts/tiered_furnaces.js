// Tiered Furnaces' tiers past copper take an alloy of their metal in place of the metal, in a
// ring of eight around the furnace or upgrade: steel for iron, Electrum for gold and Adamant
// for diamonds. The iron and diamond recipes that took a plus of four take the full ring too,
// and the recipes that went from base straight to iron, skipping copper, are removed. Copper
// keeps plain copper. Netherite furnaces and upgrades take Duratium, Oritech's alloy of
// netherite, on the smithing table. The Peltier Element, which runs a furnace on The Cube's
// FE, is needed early, so it only swaps its iron for Oritech's nickel, mined and smelted.

// The alloy that replaces each tier's metal, by the metal's tag
const ALLOY_BY_METAL = {
  'c:ingots/iron': '#c:ingots/steel',
  'c:ingots/gold': '#c:ingots/electrum',
  'c:gems/diamond': '#c:ingots/adamant',
}

// The recipes that go from base straight to iron, skipping copper
const SKIPS_COPPER = ['furnace', 'blast_furnace', 'smoker', 'kiln', 'upgrade'].map(kind => `tieredfurnaces:base_to_iron_${kind}`)

// The pattern symbol for the metal, as Tiered Furnaces writes it
const METAL = 'M'

const ingredientOf = json => (json.has('tag') ? `#${json.get('tag').getAsString()}` : String(json.get('item').getAsString()))

// The ring of metal around the pattern's center
const ringOf = rows => {
  const ring = METAL + METAL + METAL
  return [ring, METAL + rows[1][1] + METAL, ring]
}

ServerEvents.recipes(event => {
  SKIPS_COPPER.forEach(id => event.remove({ id: id }))

  const replaced = []
  event.forEachRecipe({ mod: 'tieredfurnaces', type: 'minecraft:crafting_shaped' }, recipe => {
    if (SKIPS_COPPER.includes(String(recipe.getId()))) return
    const json = recipe.json
    const keyJson = json.getAsJsonObject('key')
    if (!keyJson.has(METAL)) return
    const metalJson = keyJson.getAsJsonObject(METAL)
    if (!metalJson.has('tag')) return
    const metal = String(metalJson.get('tag').getAsString())
    const alloy = ALLOY_BY_METAL[metal]
    if (alloy == null) return

    const key = {}
    keyJson.keySet().forEach(symbol => (key[String(symbol)] = ingredientOf(keyJson.getAsJsonObject(symbol))))
    key[METAL] = alloy
    const rows = []
    json.getAsJsonArray('pattern').forEach(row => rows.push(String(row.getAsString())))
    const result = json.getAsJsonObject('result')
    replaced.push({
      id: String(recipe.getId()),
      result: Item.of(String(result.get('id').getAsString()), result.has('count') ? result.get('count').getAsInt() : 1),
      pattern: ringOf(rows),
      key: key,
    })
  })
  replaced.forEach(recipe => {
    event.remove({ id: recipe.id })
    event.shaped(recipe.result, recipe.pattern, recipe.key).id(recipe.id)
  })
  console.info(`[tiered furnaces] ${replaced.length} recipes take alloys`)

  event.replaceInput({ id: 'tieredfurnaces:peltier_element' }, '#c:ingots/iron', '#c:ingots/nickel')

  event.replaceInput(
    { mod: 'tieredfurnaces', type: 'minecraft:smithing_transform' },
    '#c:ingots/netherite',
    '#c:ingots/duratium',
  )
})
