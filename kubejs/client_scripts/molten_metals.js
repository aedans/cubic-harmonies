// Says how to cool molten metal (startup_scripts/molten_metals.js). JEI doesn't show water's.

ItemEvents.modifyTooltips(event => {
  const molten = global.moltenMetals
  molten.metals.forEach(metal => {
    event.add(`kubejs:molten_${metal.name}`, [
      Text.gray(`Drop in water to cool it, with a ${molten.waterChance * 100}% chance to make anything, or craft two with a water bucket into one`),
      Text.gray('An Industrial Chiller quenches it in creosote without losing any'),
    ])
  })
})
