// Every alloy Oritech's Foundry makes comes out as two molten metal (server_scripts/alloys.js). Dropped in
// water, half of it turns into ingots, one a craft on average, as the Foundry made before, and two craft into one
// ingot (server_scripts/alloys.js). Oritech's Industrial
// Chiller quenches it in creosote without losing any, so it doubles an alloy.

global.moltenMetals = {
  perCraft: 2,
  waterChance: 0.5,
  creosoteMb: 100,
  // Each metal's name, and its ingot
  metals: [
    { name: 'bronze', ingot: 'railcraft:bronze_ingot' },
    { name: 'brass', ingot: 'railcraft:brass_ingot' },
    { name: 'invar', ingot: 'railcraft:invar_ingot' },
    { name: 'black_iron', ingot: 'extendedcrafting:black_iron_ingot' },
    { name: 'redstone', ingot: 'extendedcrafting:redstone_ingot' },
    { name: 'ender', ingot: 'extendedcrafting:ender_ingot' },
    { name: 'steel', ingot: 'oritech:steel_ingot' },
    { name: 'electrum', ingot: 'oritech:electrum_ingot' },
    { name: 'energite', ingot: 'oritech:energite_ingot' },
    { name: 'biosteel', ingot: 'oritech:biosteel_ingot' },
    { name: 'adamant', ingot: 'oritech:adamant_ingot' },
    { name: 'duratium', ingot: 'oritech:duratium_ingot' },
    { name: 'netherite', ingot: 'minecraft:netherite_ingot' },
    { name: 'modularium', ingot: 'modular_machinery_reborn:modularium' },
  ],
}

StartupEvents.registry('item', event => {
  global.moltenMetals.metals.forEach(metal => {
    const words = metal.name.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1))
    event.create(`molten_${metal.name}`)
      .displayName(`Molten ${words.join(' ')}`)
      // Drawn by tools/textures/molten.ts
      .texture(`kubejs:item/molten_${metal.name}`)
  })
})
