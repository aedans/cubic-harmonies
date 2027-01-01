// What overworld mobs wear and carry, wild or caged, and what it's processed into. cube-tweaks gives each mob its gear as
// it spawns, from the loot tables made here, and vanilla drops it worn when a player or a Clicker kills the mob. Worn
// gear gives scraps. Repaired, by Repair Talismans in an Alchemical Chest, it gives everything it was made of:
//   - Armor, tools and bows go through the Pulverizer. Leather also grinds into rotten flesh, and the Philosopher's
//     Stone turns flesh back into leather at a loss.
//   - Creepers' Blast Charms go through the Centrifuge in water, and spiders' Silk Charms through it dry.
// Oritech's own recycling takes any gear for one dust, worn or not, so gear leaves its tags.

const ARMOR_SLOTS = { helmet: 5, chestplate: 8, leggings: 7, boots: 4 }
const TOOLS = { sword: 2, axe: 3, pickaxe: 3, shovel: 1, hoe: 2, spear: 1 }

// Every piece a mob has drops, so that a player gets what they see: vanilla's own armor and tools don't spawn on these mobs
// (cube-tweaks). 1 is the most that still drops it worn, and only for a player or a Clicker: anything higher and vanilla
// drops it whole, however the mob died
const DROP_CHANCE = 1

// Each mob: how often each armor slot is filled and with what (by weight), and how often it holds something and what
const ZOMBIE_TOOLS = { wooden_sword: 4, stone_sword: 4, iron_sword: 1, wooden_shovel: 4, stone_shovel: 4, iron_shovel: 1, stone_axe: 2 }
const MOB_GEAR = {
  // Copper and gold from zombies and iron from skeletons, before a Deep Drill
  zombie: { armor: { leather: 99, copper: 50, chainmail: 20, iron: 15, golden: 14, diamond: 2 }, fills: 0.07, holds: ZOMBIE_TOOLS, holding: 0.06 },
  husk: { armor: { leather: 160, golden: 30, iron: 10 }, fills: 0.07, holds: ZOMBIE_TOOLS, holding: 0.06 },
  drowned: { armor: { leather: 120, chainmail: 70, iron: 10 }, fills: 0.07 },
  skeleton: { armor: { chainmail: 4, leather: 4, iron: 1 }, fills: 0.08, holds: { bow: 1 }, holding: 1 },
  stray: { armor: { leather: 1 }, fills: 0.08, holds: { bow: 1 }, holding: 1 },
  bogged: { armor: { leather: 1 }, fills: 0.08, holds: { bow: 1 }, holding: 1 },
  parched: { armor: { leather: 1 }, fills: 0.08, holds: { bow: 1 }, holding: 1 },
  creeper: { holds: { 'kubejs:blast_charm': 1 }, holding: 0.2 },
  spider: { holds: { 'kubejs:silk_charm': 1 }, holding: 0.2 },
  cave_spider: { holds: { 'kubejs:silk_charm': 1 }, holding: 0.2 },
}

// What armor and tools of each material give whole, by what they were made from, and worn. Diamond tools that took only
// one diamond give nothing worn.
const GEAR_MATERIALS = {
  leather: { whole: 'minecraft:leather', worn: 'minecraft:leather', tools: false },
  chainmail: { whole: 'oritech:iron_dust', worn: 'oritech:small_iron_dust', tools: false },
  copper: { whole: 'oritech:copper_dust', worn: 'oritech:small_copper_dust', tools: true },
  iron: { whole: 'oritech:iron_dust', worn: 'oritech:small_iron_dust', tools: true },
  golden: { whole: 'oritech:gold_dust', worn: 'oritech:small_gold_dust', tools: true },
  diamond: { whole: 'minecraft:diamond', worn: 'minecraft:diamond', tools: true },
}
const RECYCLING_TAGS = ['biomass', 'iron_dust', 'gold_dust', 'diamond']

// Short, since a Pulverizer's usual 100 ticks cost more FE than most gear is worth
const GEAR_TICKS = 20

const withMod = id => id.includes(':') ? id : `minecraft:${id}`

const gearPool = (chance, weights) => ({
  rolls: 1,
  conditions: [{ condition: 'minecraft:random_chance', chance: chance }],
  entries: Object.keys(weights).map(id => ({ type: 'minecraft:item', name: withMod(id), weight: weights[id] })),
})

// Every armor and tool that's processed, with how much of its material it took
const allGear = () => {
  const gear = []
  Object.keys(GEAR_MATERIALS).forEach(material => {
    const add = parts => Object.keys(parts).forEach(part => gear.push({
      id: `minecraft:${material}_${part}`, material: GEAR_MATERIALS[material], count: parts[part],
    }))
    add(ARMOR_SLOTS)
    if (GEAR_MATERIALS[material].tools) add(TOOLS)
  })
  return gear
}

ServerEvents.generateData('after_mods', event => {
  const gear = {}
  Object.keys(MOB_GEAR).forEach(mob => {
    const entry = MOB_GEAR[mob]
    const pools = entry.armor == null ? [] : Object.keys(ARMOR_SLOTS).map(slot => {
      const weights = {}
      Object.keys(entry.armor).forEach(material => { weights[`${material}_${slot}`] = entry.armor[material] })
      return gearPool(entry.fills, weights)
    })
    if (entry.holds != null) pools.push(gearPool(entry.holding, entry.holds))
    event.json(`cube:loot_table/gear/${mob}`, { type: 'minecraft:equipment', pools: pools })
    gear[`minecraft:${mob}`] = { loot_table: `cube:gear/${mob}`, slot_drop_chances: DROP_CHANCE }
  })
  event.json('cube_tweaks:data_maps/entity_type/mob_gear', { values: gear })
})

ServerEvents.tags('item', event => {
  const recycled = allGear().map(gear => gear.id).concat(['minecraft:leather'])
  RECYCLING_TAGS.forEach(tag => event.remove(`oritech:recyclable/${tag}`, recycled))
})

ServerEvents.recipes(event => {
  const whole = id => ({ type: 'neoforge:components', items: id, components: { 'minecraft:damage': 0 } })
  const worn = id => ({ type: 'neoforge:difference', base: { item: id }, subtracted: whole(id) })
  // Both ways of processing one piece. `fluid` is what the machine takes with it, if any
  const process = (machine, id, wholeResults, wornResult, fluid) => {
    const add = (state, ingredient, results) => {
      const recipe = { type: machine, ingredients: [ingredient], results: results, time: GEAR_TICKS }
      if (fluid != null) recipe.fluidInput = fluid
      event.custom(recipe).id(`cube:gear/${state}/${id.split(':')[1]}`)
    }
    add('whole', whole(id), wholeResults)
    if (wornResult != null) add('worn', worn(id), [wornResult])
  }

  allGear().forEach(gear => {
    const scraps = gear.material.worn === 'minecraft:diamond' && gear.count === 1 ? null : { id: gear.material.worn, count: 1 }
    process('oritech:pulverizer', gear.id, [{ id: gear.material.whole, count: gear.count }], scraps)
  })
  process('oritech:pulverizer', 'minecraft:bow', [{ id: 'minecraft:string', count: 3 }], { id: 'minecraft:string', count: 1 })
  // Wool, since string is worth too little to pay for the FE, in both output slots, since a stack is 9
  const wool = { id: 'minecraft:white_wool', count: 8 }
  process('oritech:centrifuge', 'kubejs:silk_charm', [wool, wool], { id: 'minecraft:string', count: 1 })
  process('oritech:centrifuge_fluid', 'kubejs:blast_charm', [{ id: 'minecraft:gunpowder', count: 4 }], { id: 'minecraft:gunpowder', count: 1 },
    { fluid: 'minecraft:water', amount: 250 })

  event.custom({
    type: 'oritech:pulverizer',
    ingredients: [{ item: 'minecraft:leather' }],
    results: [{ id: 'minecraft:rotten_flesh', count: 2 }],
    time: GEAR_TICKS,
  }).id('cube:pulverizer/rotten_flesh_from_leather')
  event.shapeless('minecraft:leather', ['projecte:philosophers_stone', '3x minecraft:rotten_flesh']).id('cube:crafting/leather_from_rotten_flesh')
  event.shapeless('2x minecraft:rotten_flesh', ['projecte:philosophers_stone', 'minecraft:leather']).id('cube:crafting/rotten_flesh_from_leather')
})
