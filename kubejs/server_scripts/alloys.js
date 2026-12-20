// Alloys follow Oritech's steel: two of each metal make one in a crafting grid, and one of
// each makes one in Oritech's Foundry, so the Foundry is twice as efficient. Oritech's
// steel, electrum and adamant already work this way. The Foundry takes one item per slot,
// so every alloy is made 1:1, including bronze, brass and invar.

// Each alloy, the crafting recipe it replaces, if any, and its two ingredients
const ALLOYS = [
  { id: 'railcraft:bronze_ingot', replaces: 'railcraft:bronze_ingot_crafted_with_ingots', a: '#c:ingots/copper', b: '#c:ingots/tin' },
  { id: 'railcraft:brass_ingot', replaces: 'railcraft:brass_ingot_crafted_with_ingots', a: '#c:ingots/copper', b: '#c:ingots/zinc' },
  { id: 'railcraft:invar_ingot', replaces: 'railcraft:invar_ingot_crafted_with_ingots', a: '#c:ingots/iron', b: '#c:ingots/nickel' },
  { id: 'extendedcrafting:black_iron_ingot', replaces: 'extendedcrafting:black_iron_ingot', a: '#c:ingots/iron', b: '#c:dyes/black' },
  { id: 'extendedcrafting:redstone_ingot', replaces: 'extendedcrafting:redstone_ingot', a: '#c:ingots/iron', b: '#c:dusts/redstone' },
  { id: 'extendedcrafting:ender_ingot', replaces: 'extendedcrafting:ender_ingot', a: '#c:ingots/iron', b: '#c:ender_pearls' },
  // Oritech's alloys that only the Foundry made
  { id: 'oritech:energite_ingot', a: '#c:ingots/nickel', b: 'oritech:fluxite' },
  { id: 'oritech:biosteel_ingot', a: '#c:ingots/iron', b: 'oritech:raw_biopolymer' },
  { id: 'oritech:duratium_ingot', a: '#c:ingots/platinum', b: '#c:ingots/netherite' },
]

// Oritech's Foundry time for its alloys
const FOUNDRY_TICKS = 80

const ingredientJson = id => (id.startsWith('#') ? { tag: id.slice(1) } : { item: id })

ServerEvents.recipes(event => {
  ALLOYS.forEach(alloy => {
    const name = alloy.id.split(':')[1]
    if (alloy.replaces) event.remove({ id: alloy.replaces })
    event.shaped(alloy.id, ['aa', 'bb'], { a: alloy.a, b: alloy.b }).id(`ultracube:alloy/${name}`)
    if (alloy.id.startsWith('oritech:')) return
    event.custom({
      type: 'oritech:foundry',
      ingredients: [ingredientJson(alloy.a), ingredientJson(alloy.b)],
      results: [{ id: alloy.id, count: 1 }],
      time: FOUNDRY_TICKS,
    }).id(`ultracube:foundry/${name}`)
  })
})
