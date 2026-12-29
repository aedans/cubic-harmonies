// Extended Crafting's Basic Table does the work of Railcraft's Rolling Machines, which are gone
// (startup_scripts/no_duplicates.js and no_wireless_energy.js): rails, plates, rebar and track parts. Pipes couldn't
// reach the manual one, and the powered one ran on the charge network, so a Basic Auto Table is what automates rails.
// Each recipe keeps its shape and what it makes. This runs after clamp_recipe_outputs.js has fitted those to the stack
// limit, and after the scripts that remove the recipes for what the pack doesn't use.

const ROLLING_TABLE_TIER = 1

ServerEvents.recipes(event => {
  const rolled = []
  event.forEachRecipe({ type: 'railcraft:rolling' }, recipe => {
    rolled.push({ id: String(recipe.getId()), json: JSON.parse(String(recipe.json.toString())) })
  })
  rolled.forEach(recipe => {
    event.remove({ id: recipe.id })
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: ROLLING_TABLE_TIER,
      pattern: recipe.json.pattern,
      key: recipe.json.key,
      result: recipe.json.result,
    }).id(`cube:basic_table/${recipe.id.split('/').pop()}`)
  })
  console.info(`[rolling] ${rolled.length} recipes moved to the Basic Table`)
})
