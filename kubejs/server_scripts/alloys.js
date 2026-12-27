// Alloys take four of each metal for one in a crafting grid, like a netherite ingot, and
// one of each in Oritech's Foundry, so the Foundry stays worth building even when EMC makes
// the metals cheap. The Foundry takes one item per slot, so every alloy is made 1:1,
// including bronze, brass and invar. Extended Crafting's Redstone and Ender Ingots take Just
// Dire Things' Ferricore in place of iron. Oritech's alloys take more of the pack than its
// defaults, each tier more than the last, and each past steel takes Just Dire Things' goo
// material of its tier: Coal Coke in steel, Blazegold and Luminessence
// in electrum, Celestigem and Energite in Adamant, and Eclipse Alloy and Red Matter in
// Duratium. Duratium stays out of the crafting grid, as in Oritech, and keeps Oritech's
// Atomic Forge recipe from platinum and Reinforced Carbon Sheets. Energite, Biosteel and
// netherite keep Oritech's ingredients, and the first two only the Foundry makes. Modular Machinery's Modularium, which every casing,
// bus and controller takes, is Red Matter and netherite, so the Compressor and Decompressor
// (compress_machines.js) come after Red Matter. It makes MODULARIUM_PER_CRAFT a craft, since
// each machine takes about 540.
//
// The Foundry pours molten metal, two for each craft (startup_scripts/molten_metals.js). In water half
// of it is lost, so a craft makes one ingot on average, and two craft with a water bucket into one ingot,
// which an Auto Table automates. Oritech's Industrial Chiller loses none, so it
// doubles every alloy, for FE and Railcraft's creosote. The Foundry spends an eighth of its FE in hot
// biomes and the Chiller in cold ones (cube-tweaks), so the molten metal is worth carrying between them,
// and electrum takes the Chiller's Luminessence (luminessence.js) the other way. Creosote rather than
// water, which the Chiller would freeze into ice whenever it ran out of metal.

const MODULARIUM_PER_CRAFT = 8

// Each alloy, the recipes it replaces, its two ingredients, whether only the Foundry's recipe is
// made here, and how many ingots a craft or a molten metal makes (default 1)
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
    b: 'extendedcrafting:luminessence',
  },
  {
    id: 'oritech:energite_ingot',
    replaces: ['oritech:foundry/alloy/energite'],
    a: '#c:ingots/nickel',
    b: 'oritech:fluxite',
    foundryOnly: true,
  },
  {
    id: 'oritech:biosteel_ingot',
    replaces: ['oritech:foundry/alloy/biosteel'],
    a: 'oritech:raw_biopolymer',
    b: '#c:ingots/iron',
    foundryOnly: true,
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
    id: 'minecraft:netherite_ingot',
    replaces: ['oritech:foundry/alloy/netherite'],
    a: '#c:ingots/gold',
    b: 'minecraft:netherite_scrap',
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
// 512 FE a molten metal, or 64 in a cold biome. A craft's two cost less than the Foundry's 1,280 FE, so with the
// Chiller an alloy takes less FE an ingot as well as half the ingredients, even at a hub
const QUENCH_TICKS = 2

const moltenOf = id => {
  const metal = global.moltenMetals.metals.find(entry => entry.ingot === id)
  if (!metal) throw new Error(`No molten metal for ${id}`)
  return `kubejs:molten_${metal.name}`
}

const ingredientJson = id => (id.startsWith('#') ? { tag: id.slice(1) } : { item: id })

ServerEvents.recipes(event => {
  ALLOYS.forEach(alloy => {
    const name = alloy.id.split(':')[1]
    const count = alloy.count || 1
    alloy.replaces.forEach(id => event.remove({ id: id }))
    if (!alloy.foundryOnly) {
      event.shapeless(Item.of(alloy.id, count), [alloy.a, alloy.a, alloy.a, alloy.a, alloy.b, alloy.b, alloy.b, alloy.b]).id(`cube:alloy/${name}`)
    }
    event.custom({
      type: 'oritech:foundry',
      ingredients: [ingredientJson(alloy.a), ingredientJson(alloy.b)],
      results: [{ id: moltenOf(alloy.id), count: global.moltenMetals.perCraft }],
      time: FOUNDRY_TICKS,
    }).id(`cube:foundry/${name}`)
    event.custom({
      type: 'oritech:cooler',
      fluidInput: { fluid: 'railcraft:creosote', amount: global.moltenMetals.creosoteMb },
      ingredients: [{ item: moltenOf(alloy.id) }],
      results: [{ id: alloy.id, count: count }],
      time: QUENCH_TICKS,
    }).id(`cube:cooler/${name}`)
    event.shapeless(Item.of(alloy.id, count), [moltenOf(alloy.id), moltenOf(alloy.id), 'minecraft:water_bucket']).id(`cube:cool/${name}`)
  })
})

// What cube-tweaks turns molten metal into in water
ServerEvents.generateData('after_mods', event => {
  const values = {}
  ALLOYS.forEach(alloy => {
    values[moltenOf(alloy.id)] = { result: alloy.id, count: alloy.count || 1, chance: global.moltenMetals.waterChance }
  })
  event.json('cube_tweaks:data_maps/item/water_quench', { values: values })
})
