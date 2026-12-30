// What a run of each machine takes, at the pack's prices (docs/PRICING.md, Machines and abilities).
import type { Recipe } from './pack.ts'

export type Machine =
  | 'auto table' | 'furnace' | 'blast furnace' | 'foundry' | 'chiller' | 'assembler' | 'centrifuge' | 'pulverizer'
  | 'fragment forge' | 'refinery' | 'atomic forge' | 'accelerator' | 'coke oven' | 'laser' | 'goo' | 'cage' | 'condenser'
  | 'gathering'
export type Work = { machine: Machine; fe: number; ticks: number }

// Oritech's machines, by recipe type: config/oritech-common.toml's energyPerTick
const ORITECH = new Map<string, { machine: Machine; fePerTick: number }>([
  ['assembler', { machine: 'assembler', fePerTick: 128 }],
  ['centrifuge', { machine: 'centrifuge', fePerTick: 64 }],
  ['centrifuge_fluid', { machine: 'centrifuge', fePerTick: 64 }],
  ['pulverizer', { machine: 'pulverizer', fePerTick: 32 }],
  ['grinder', { machine: 'fragment forge', fePerTick: 256 }],
  ['refinery', { machine: 'refinery', fePerTick: 64 }],
  ['atomic_forge', { machine: 'atomic forge', fePerTick: 1024 }],
  ['foundry', { machine: 'foundry', fePerTick: 16 }],
  ['cooler', { machine: 'chiller', fePerTick: 256 }],
])
const CRAFTING = new Set(['crafting_shaped', 'crafting_shapeless', 'shaped', 'shapeless', 'shaped_table', 'shapeless_table'])
// FE to make or pump what a run takes of each fluid, roughly. Recipes with any other fluid are left out.
const FLUIDS = new Map([
  ['minecraft:water', 5], ['railcraft:creosote', 20], ['kubejs:liquid_glowstone', 0],
  ['justdirethings:polymorphic_fluid_source', 400], ['#c:naphtha', 900], ['#c:biodiesel', 1500], ['#c:turbofuel', 4000],
])

export const craft = (tier: number, items: number): Work =>
  ({ machine: 'auto table', fe: 200 * tier + 5 * items, ticks: 20 * tier })

export const workOf = (recipe: Recipe): Work | undefined => {
  const { kind, time, fluid } = recipe
  if (CRAFTING.has(kind)) return craft(recipe.tier, recipe.inputs.reduce((sum, input) => sum + input.count, 0))
  // Railcraft's burns fuel, where the others take a Peltier Element
  if (kind === 'blasting' && recipe.id.startsWith('railcraft:')) return { machine: 'blast furnace', fe: 0, ticks: 400 }
  if (kind === 'smelting' || kind === 'blasting') return { machine: 'furnace', fe: 200, ticks: 100 }
  // Two particles, each at half the speed
  if (kind === 'particle_collision') return { machine: 'accelerator', fe: time ** 2 / 4, ticks: 0 }
  const oritech = ORITECH.get(kind), fluidFe = fluid === undefined ? 0 : FLUIDS.get(fluid)
  if (oritech === undefined || fluidFe === undefined) return undefined
  return { machine: oritech.machine, fe: oritech.fePerTick * time + fluidFe, ticks: time }
}
