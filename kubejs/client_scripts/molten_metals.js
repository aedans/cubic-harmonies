// Says how to cool molten metal (startup_scripts/molten_metals.js). JEI shows only the Chiller's recipes.

ItemEvents.modifyTooltips(event => {
  const molten = global.moltenMetals
  molten.metals.forEach(metal => {
    event.add(`kubejs:molten_${metal.name}`, [
      Text.gray(`Drop in water to cool it, with a ${molten.waterChance * 100}% chance to make anything`),
      Text.gray('An Industrial Chiller quenches it in creosote without losing any'),
    ])
  })
})
