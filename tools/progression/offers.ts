// Every way to make an item, as data: what one takes, and the work that goes into it. Recipes are most of them. The rest are what
// no recipe says: goo, ores' byproducts, withers, compression, and the condenser.
import type { Factory } from './factories.ts'
import { gathered } from './gathering.ts'
import { craft, workOf } from './machines.ts'
import type { Work } from './machines.ts'
import type { Choice, Pack, Recipe } from './pack.ts'

// For one of the item
export type Offer = { item: string; how: string; parts: Choice[]; work: Work[] }
type Goo = { block: string; makes: string; revive: string; minutes: number }

const TICKS_PER_MINUTE = 1200
// Goo dies half the times it makes an ore, and takes one of these and a click to revive
const GOO: Goo[] = [
  { block: 'minecraft:iron_block', makes: 'justdirethings:raw_ferricore', revive: 'minecraft:rotten_flesh', minutes: 2 },
  { block: 'minecraft:gold_block', makes: 'justdirethings:raw_blazegold', revive: 'minecraft:nether_wart', minutes: 2 },
  { block: 'minecraft:diamond_block', makes: 'justdirethings:celestigem', revive: 'minecraft:ender_pearl', minutes: 4 },
  { block: 'minecraft:netherite_block', makes: 'justdirethings:raw_eclipsealloy', revive: 'minecraft:sculk', minutes: 4 },
  { block: 'minecraft:coal_block', makes: 'justdirethings:coal_t1', revive: 'minecraft:sugar', minutes: 2 },
  { block: 'justdirethings:coalblock_t1', makes: 'justdirethings:coal_t2', revive: 'minecraft:nether_wart', minutes: 2 },
  { block: 'justdirethings:coalblock_t2', makes: 'justdirethings:coal_t3', revive: 'minecraft:ender_pearl', minutes: 4 },
  { block: 'justdirethings:coalblock_t3', makes: 'justdirethings:coal_t4', revive: 'minecraft:sculk', minutes: 4 },
]
const PLACE_FE = 50, CLICK_FE = 50
const PULVERIZE: Work = { machine: 'pulverizer', fe: 3200, ticks: 100 }
// Condensing burns something for the EMC and spends it again, at 1.5 FE each way (config/projectfe-server.toml)
const FE_PER_EMC = 3, FE_PER_ITEM = 100
const COMPRESSED = /^compress:([^/]+)\/(.+)\/(\d+)$/

const one = (item: string, count = 1): Choice => ({ anyOf: [item], count })
const share = (work: Work, of: number): Work => ({ ...work, fe: work.fe / of, ticks: work.ticks / of })

const fromRecipe = (recipe: Recipe): Offer[] => {
  const work = workOf(recipe), { item, count } = recipe.output
  return work === undefined ? [] : [{
    item,
    how: recipe.id,
    parts: recipe.inputs.map(input => ({ ...input, count: input.count / count })),
    work: [share(work, count)],
  }]
}

const fromGoo = ({ goo }: Factory): Offer[] => GOO.map(({ block, makes, revive, minutes }) => ({
  item: makes,
  how: 'goo',
  parts: [one(block, 1 / goo.yield), one(revive, 0.5 / goo.yield)],
  work: [share({ machine: 'goo', fe: PLACE_FE + goo.breakFe + CLICK_FE / 2, ticks: minutes * TICKS_PER_MINUTE }, goo.yield)],
}))

// A run gives 6 nuggets, and the gold or copper comes back as dust, so only the run counts
const byproducts: Offer[] = ['railcraft:tin_ingot', 'railcraft:zinc_ingot']
  .map(item => ({ item, how: 'pulverizing', parts: [], work: [share(PULVERIZE, 2 / 3)] }))

const others: Offer[] = [
  { item: 'oritech:fluxite', how: 'laser', parts: [one('minecraft:amethyst_cluster')], work: [{ machine: 'laser', fe: 1254, ticks: 10 }] },
  {
    item: 'minecraft:nether_star',
    how: 'wither',
    parts: [one('minecraft:wither_skeleton_skull', 3), one('minecraft:soul_sand', 4)],
    work: [{ machine: 'cage', fe: 1500, ticks: 0 }],
  },
]

// Nine of the level below. Level 1 takes a crafting table and level 2 the Basic one, then each level the next table.
const compression = (items: Iterable<string>): Offer[] => [...items].flatMap(item => {
  const [, mod, path, digits] = COMPRESSED.exec(item) ?? []
  if (mod === undefined || path === undefined) return []
  const level = Number(digits)
  const below = level === 1 ? `${mod}:${path}` : `compress:${mod}/${path}/${level - 1}`
  return [{ item, how: 'compressing', parts: [one(below, 9)], work: [craft(Math.max(1, level - 1), 9)] }]
})

export const condensed = (emc: Map<string, number>): Offer[] => [...emc].filter(([, value]) => value > 0).map(([item, value]) => ({
  item, how: 'condensing', parts: [], work: [{ machine: 'condenser', fe: value * FE_PER_EMC + FE_PER_ITEM, ticks: 0 }],
}))

const fromGathering = ({ gathers }: Factory): Offer[] => Object.entries(gathered(gathers)).map(([item, fe]) => ({
  item, how: 'gathering', parts: [], work: [{ machine: 'gathering', fe, ticks: 0 }],
}))

const packs = ({ item, parts, work }: Offer) =>
  parts.length === 1 && parts[0]?.count === 9 && work.every(({ machine }) => machine === 'auto table')
  && Number(COMPRESSED.exec(item)?.[3] ?? 0) <= 1

// Every offer, at what a factory pays
export const offersFor = (factory: Factory, { recipes, emc }: Pack): Offer[] =>
  [
    ...recipes.filter(({ kind }) => kind !== 'cooler' || factory.quenches).flatMap(fromRecipe), ...fromGoo(factory), ...byproducts,
    ...others, ...compression(emc.keys()), ...condensed(emc), ...fromGathering(factory),
  ].map(offer => ({
    ...offer,
    work: factory.compacts && packs(offer) ? [] : offer.work.map(step => ({ ...step, fe: step.fe * factory.pays[step.machine] })),
  }))
