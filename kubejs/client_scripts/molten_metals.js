// Says how to cool molten metal (startup_scripts/molten_metals.js). JEI doesn't show water's.
// Item notes are drawn by ultracube-tweaks; docs/DESIGN.md says how to write them.

ClientEvents.generateAssets('after_mods', event => {
  const molten = global.moltenMetals
  event.json('cube_tweaks:item_notes/molten_metals', {
    notes: [{
      items: molten.metals.map(metal => `kubejs:molten_${metal.name}`),
      purpose: 'Cool it into ingots. An Industrial Chiller quenches it in creosote without losing any',
      use: [
        `Dropped in water, it has a ${molten.waterChance * 100}% chance to make an ingot`,
        `Crafting ${molten.perCraft} with a water bucket makes one ingot`,
      ],
    }],
  })
})
