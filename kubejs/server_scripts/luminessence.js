// Extended Crafting's Luminessence is crafted two at a time from six glowstone dust, two redstone
// and a gunpowder: its own recipe, with more glowstone and redstone. Oritech's Centrifuge, with a
// Fluid Addon, dissolves glowstone in water into as much Liquid Glowstone
// (startup_scripts/liquid_glowstone.js), and its Industrial Chiller sets each 100 mB into a
// Luminessence: a glowstone dust's worth, a third of what crafting takes. Compressed glowstone
// (Compress) makes one more block's worth per level, like Vile Dust: far less per glowstone, but
// fewer machine runs, so less FE. ProjectE's and ProjectExtended's recipes take Luminessence in
// place of glowstone dust, and a Luminessence Block in place of a glowstone block, except the
// Philosopher's Stone, which takes no glowstone at all (philosophers_stone.js).

const PROJECTE_MODS = ['projecte', 'projectextended']
const LIQUID_GLOWSTONE = 'kubejs:liquid_glowstone'
// Liquid Glowstone in one Luminessence, and from one glowstone dust
const LUMINESSENCE_MB = 100
const DUSTS_PER_BLOCK = 4
const GLOWSTONE_MAX_LEVEL = 8

// Each glowstone item the Centrifuge dissolves, by its recipe name, and the Luminessence it
// makes. Level n of compressed glowstone makes n + 1 blocks' worth.
const GLOWSTONE_SOURCES = [
  { name: 'glowstone_dust', ingredient: { tag: 'c:dusts/glowstone' }, luminessence: 1 },
  { name: 'glowstone', ingredient: { item: 'minecraft:glowstone' }, luminessence: DUSTS_PER_BLOCK },
]
for (let level = 1; level <= GLOWSTONE_MAX_LEVEL; level++) {
  GLOWSTONE_SOURCES.push({
    name: `glowstone_${level}`,
    ingredient: { item: `compress:minecraft/glowstone/${level}` },
    luminessence: (level + 1) * DUSTS_PER_BLOCK,
  })
}

ServerEvents.recipes(event => {
  event.remove({ id: 'extendedcrafting:luminessence' })
  event.shapeless(Item.of('extendedcrafting:luminessence', 2), [
    '#c:dusts/glowstone', '#c:dusts/glowstone', '#c:dusts/glowstone',
    '#c:dusts/glowstone', '#c:dusts/glowstone', '#c:dusts/glowstone',
    '#c:dusts/redstone', '#c:dusts/redstone', 'minecraft:gunpowder',
  ]).id('extendedcrafting:luminessence')

  GLOWSTONE_SOURCES.forEach(source => {
    const amount = source.luminessence * LUMINESSENCE_MB
    event.custom({
      type: 'oritech:centrifuge_fluid',
      fluidInput: { fluid: 'minecraft:water', amount: amount },
      ingredients: [source.ingredient],
      fluidOutputs: [{ fluid: LIQUID_GLOWSTONE, amount: amount }],
      results: [],
      time: 100,
    }).id(`cube:centrifuge/liquid_glowstone_from_${source.name}`)
  })
  event.custom({
    type: 'oritech:cooler',
    fluidInput: { fluid: LIQUID_GLOWSTONE, amount: LUMINESSENCE_MB },
    ingredients: [],
    results: [{ id: 'extendedcrafting:luminessence', count: 1 }],
    time: 100,
  }).id('cube:cooler/luminessence')

  PROJECTE_MODS.forEach(mod => {
    event.replaceInput({ mod: mod }, 'minecraft:glowstone_dust', 'extendedcrafting:luminessence')
    event.replaceInput({ mod: mod }, 'minecraft:glowstone', 'extendedcrafting:luminessence_block')
  })
})
