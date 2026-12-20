// Sophisticated Storage, Backpacks and Storage in Motion tiers, and their stack upgrades, take
// alloys the way Tiered Furnaces' do: past copper, each tier takes an alloy of its metal in
// place of the metal, steel for iron, Electrum for gold, Adamant for diamonds and Duratium for
// netherite, and a block of the alloy where it took a block. Recipes that took a plus of four
// take the full ring. Recipes that go from the base tier straight to iron, skipping copper,
// are removed; for stack upgrades, copper is Storage's tier 1+ and Backpacks' starter tier.
// Copper keeps plain copper. The tiers have their own recipe types, so this rewrites their
// JSON and adds it back under the same id.

// The alloy that replaces each metal's ingot, by the metal's tag or item
const SOPHISTICATED_ALLOY_INGOTS = {
  'c:ingots/iron': 'c:ingots/steel',
  'c:ingots/gold': 'c:ingots/electrum',
  'c:gems/diamond': 'c:ingots/adamant',
  'c:ingots/netherite': 'c:ingots/duratium',
  'minecraft:netherite_ingot': 'c:ingots/duratium',
}

// The alloy block that replaces each metal's block
const SOPHISTICATED_ALLOY_BLOCKS = {
  'c:storage_blocks/iron': 'c:storage_blocks/steel',
  'c:storage_blocks/gold': 'c:storage_blocks/electrum',
  'c:storage_blocks/diamond': 'c:storage_blocks/adamant',
  'c:storage_blocks/netherite': 'c:storage_blocks/duratium',
}

const SOPHISTICATED_IRON = ['c:ingots/iron', 'c:storage_blocks/iron']

const SOPHISTICATED_MODS = ['sophisticatedstorage', 'sophisticatedbackpacks', 'sophisticatedstorageinmotion']

// The tier recipes, by id
const SOPHISTICATED_TIER = /copper|iron|gold|diamond|netherite|stack_upgrade/

// The copper tier, in an id or ingredient
const SOPHISTICATED_COPPER = /copper|starter|tier_1_plus/

const inputOf = ingredient => (ingredient != null && typeof ingredient == 'object' ? ingredient.tag || ingredient.item : null)

// The alloy for an ingredient, or null if it isn't a tier's metal
const alloyOf = ingredient => SOPHISTICATED_ALLOY_INGOTS[inputOf(ingredient)] || SOPHISTICATED_ALLOY_BLOCKS[inputOf(ingredient)] || null

ServerEvents.recipes(event => {
  const removed = []
  const replaced = []
  SOPHISTICATED_MODS.forEach(mod => event.forEachRecipe({ mod: mod }, recipe => {
    const id = String(recipe.getId())
    if (!SOPHISTICATED_TIER.test(id.split(':')[1])) return
    const json = JSON.parse(String(recipe.json.toString()))
    const ingredients = json.key ? Object.keys(json.key).map(symbol => json.key[symbol]) : (json.ingredients || []).concat(json.addition ? [json.addition] : [])
    if (!ingredients.some(ingredient => alloyOf(ingredient) != null)) return

    if (ingredients.some(ingredient => SOPHISTICATED_IRON.includes(inputOf(ingredient))) && !SOPHISTICATED_COPPER.test(id + JSON.stringify(ingredients))) {
      removed.push(id)
      return
    }

    if (json.key) {
      // The ring is the ingot, or the block where the recipe takes no ingot
      let symbols = Object.keys(json.key)
      let metalSymbol = symbols.find(symbol => SOPHISTICATED_ALLOY_INGOTS[inputOf(json.key[symbol])]) ||
        symbols.find(symbol => SOPHISTICATED_ALLOY_BLOCKS[inputOf(json.key[symbol])])
      symbols.forEach(symbol => {
        const alloy = alloyOf(json.key[symbol])
        if (alloy != null) json.key[symbol] = { tag: alloy }
      })
      if (metalSymbol != null) json.pattern = json.pattern.map(row => row.replace(/ /g, metalSymbol))
    }
    if (json.ingredients) json.ingredients = json.ingredients.map(ingredient => (alloyOf(ingredient) != null ? { tag: alloyOf(ingredient) } : ingredient))
    if (json.addition && alloyOf(json.addition) != null) json.addition = { tag: alloyOf(json.addition) }
    delete json['neoforge:conditions']
    replaced.push({ id: id, json: json })
  }))

  removed.forEach(id => event.remove({ id: id }))
  replaced.forEach(recipe => {
    event.remove({ id: recipe.id })
    event.custom(recipe.json).id(recipe.id)
  })
  console.info(`[sophisticated tiers] ${replaced.length} recipes take alloys, ${removed.length} that skip copper removed`)
})
