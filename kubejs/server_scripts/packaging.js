// PackagedAuto's machines let one machine make many recipes, so they come as soon as machines with
// several input slots do. They're wood and gold around an ender pearl, in the Packaging Component:
// 4 planks and 4 gold by hand, and one of each in Oritech's Assembler, which also makes the machines
// from a quarter of the iron, and twice the Recipe Holders. The Packager takes a crafting table in
// place of the removed Crafter.

const PACKAGING_COMPONENT = 'packagedauto:package_component'

// Each recipe Oritech's Assembler makes, one of each ingredient
const PACKAGING_ASSEMBLY = [
  {
    id: PACKAGING_COMPONENT,
    count: 1,
    ingredients: [{ tag: 'minecraft:planks' }, { tag: 'c:ingots/gold' }, { tag: 'c:ender_pearls' }],
  },
  {
    id: 'packagedauto:packager',
    count: 1,
    ingredients: [{ item: PACKAGING_COMPONENT }, { item: 'minecraft:crafting_table' }, { item: 'minecraft:piston' }, { tag: 'c:ingots/iron' }],
  },
  {
    id: 'packagedauto:unpackager',
    count: 1,
    ingredients: [{ item: PACKAGING_COMPONENT }, { tag: 'c:chests/wooden' }, { tag: 'classicpipes:pipes/item' }, { tag: 'c:ingots/iron' }],
  },
  {
    id: 'packagedauto:recipe_holder',
    count: 4,
    ingredients: [{ item: PACKAGING_COMPONENT }, { item: 'minecraft:glowstone' }, { tag: 'c:glass_blocks' }, { tag: 'c:ingots/copper' }],
  },
]

ServerEvents.recipes(event => {
  event.remove({ id: 'packagedauto:package_component' })
  event.shaped(PACKAGING_COMPONENT, ['GWG', 'WEW', 'GWG'], {
    G: '#c:ingots/gold',
    W: '#minecraft:planks',
    E: '#c:ender_pearls',
  }).id('packagedauto:package_component')

  event.remove({ id: 'packagedauto:packager' })
  event.shaped('packagedauto:packager', ['ICI', 'RTR', 'IPI'], {
    I: '#c:ingots/iron',
    C: PACKAGING_COMPONENT,
    R: '#c:dusts/redstone',
    T: 'minecraft:crafting_table',
    P: 'minecraft:piston',
  }).id('packagedauto:packager')

  PACKAGING_ASSEMBLY.forEach(recipe => {
    event.custom({
      type: 'oritech:assembler',
      ingredients: recipe.ingredients,
      results: [{ id: recipe.id, count: recipe.count }],
      time: 96,
    }).id(`cube:assembler/${recipe.id.split(':')[1]}`)
  })
})
