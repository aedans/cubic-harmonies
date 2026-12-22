// Alloys take four of each metal for one in a crafting grid, like a netherite ingot, and
// one of each in Oritech's Foundry, so the Foundry stays worth building even when EMC makes
// the metals cheap. The Foundry takes one item per slot, so every alloy is made 1:1,
// including bronze, brass and invar. Extended Crafting's Redstone and Ender Ingots take Just
// Dire Things' Ferricore in place of iron. Oritech's alloys take more of the pack than its
// defaults, each tier more than the last, and each past steel takes Just Dire Things' goo
// material of its tier: Coal Coke in steel, Blazegold and Redstone Ingots (from Ferricore)
// in electrum, Celestigem and Energite in Adamant, and Eclipse Alloy and Red Matter in
// Duratium. Duratium stays out of the crafting grid, as in Oritech, and keeps Oritech's
// Atomic Forge recipe from platinum and Reinforced Carbon Sheets. Energite and Biosteel
// keep Oritech's Foundry-only recipes. Modular Machinery's Modularium, which every casing,
// bus and controller takes, is Red Matter and netherite, so the Compressor and Decompressor
// (compress_machines.js) come after Red Matter. It makes MODULARIUM_PER_CRAFT a craft, since
// each machine takes about 540.

const MODULARIUM_PER_CRAFT = 8

// Each alloy, the recipes it replaces, its two ingredients, whether it crafts by hand, and
// how many a craft makes (default 1)
const ALLOYS = [
  { id: 'railcraft:bronze_ingot', replaces: ['railcraft:bronze_ingot_crafted_with_ingots'], a: '#c:ingots/copper', b: '#c:ingots/tin' },
  { id: 'railcraft:brass_ingot', replaces: ['railcraft:brass_ingot_crafted_with_ingots'], a: '#c:ingots/copper', b: '#c:ingots/zinc' },
  { id: 'railcraft:invar_ingot', replaces: ['railcraft:invar_ingot_crafted_with_ingots'], a: '#c:ingots/iron', b: '#c:ingots/nickel' },
  { id: 'extendedcrafting:black_iron_ingot', replaces: ['extendedcrafting:black_iron_ingot'], a: '#c:ingots/iron', b: '#c:dyes/black' },
  { id: 'extendedcrafting:redstone_ingot', replaces: ['extendedcrafting:redstone_ingot'], a: 'justdirethings:ferricore_ingot', b: '#c:dusts/redstone' },
  { id: 'extendedcrafting:ender_ingot', replaces: ['extendedcrafting:ender_ingot'], a: 'justdirethings:ferricore_ingot', b: '#c:ender_pearls' },
  {
    id: 'oritech:steel_ingot',
    replaces: ['oritech:crafting/alloy/steel', 'oritech:foundry/alloy/steel'],
    a: '#c:ingots/iron',
    b: '#c:coal_coke',
  },
  {
    id: 'oritech:electrum_ingot',
    replaces: ['oritech:crafting/alloy/electrum', 'oritech:foundry/alloy/electrum'],
    a: 'justdirethings:blazegold_ingot',
    b: 'extendedcrafting:redstone_ingot',
  },
  {
    id: 'oritech:adamant_ingot',
    replaces: ['oritech:crafting/alloy/adamant', 'oritech:foundry/alloy/adamant'],
    a: 'justdirethings:celestigem',
    b: 'oritech:energite_ingot',
  },
  {
    id: 'oritech:duratium_ingot',
    replaces: ['oritech:foundry/alloy/duratium'],
    a: 'justdirethings:eclipsealloy_ingot',
    b: 'projecte:red_matter',
    foundryOnly: true,
  },
  {
    id: 'modular_machinery_reborn:modularium',
    replaces: ['modular_machinery_reborn:modularium_ingot'],
    a: 'projecte:red_matter',
    b: '#c:ingots/netherite',
    count: MODULARIUM_PER_CRAFT,
  },
]

// Oritech's Foundry time for its alloys
const FOUNDRY_TICKS = 80

const ingredientJson = id => (id.startsWith('#') ? { tag: id.slice(1) } : { item: id })

ServerEvents.recipes(event => {
  ALLOYS.forEach(alloy => {
    const name = alloy.id.split(':')[1]
    const count = alloy.count || 1
    alloy.replaces.forEach(id => event.remove({ id: id }))
    if (!alloy.foundryOnly) {
      event.shapeless(Item.of(alloy.id, count), [alloy.a, alloy.a, alloy.a, alloy.a, alloy.b, alloy.b, alloy.b, alloy.b]).id(`ultracube:alloy/${name}`)
    }
    event.custom({
      type: 'oritech:foundry',
      ingredients: [ingredientJson(alloy.a), ingredientJson(alloy.b)],
      results: [{ id: alloy.id, count: count }],
      time: FOUNDRY_TICKS,
    }).id(`ultracube:foundry/${name}`)
  })
})
