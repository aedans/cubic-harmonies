// The factories a goal is priced for.
import type { Gathering } from './gathering.ts'
import type { Machine } from './machines.ts'
import { OPTIMIZATIONS } from './optimizations.ts'
import type { Optimization } from './optimizations.ts'

export type Factory = {
  name: string
  gathers: Gathering
  // What it pays of each machine's listed FE
  pays: Record<Machine, number>
  // Whether it cools molten metal in the Industrial Chiller. In water, half is lost.
  quenches: boolean
  // Whether storage packs nine of something into a block, up to compression level 1, for no FE
  compacts: boolean
  // Raw ore from each ore goo makes, and FE to break it
  goo: { yield: number; breakFe: number }
}

// Automated and nothing more: drills fed by lasers, mobs left where they spawn, an Iron Sword with Smite II, which takes four hits
// for a mob that isn't undead, oaks felled by a Ferricore Axe, Peltier Elements, and catalysts from the Advanced Table
export const ORDINARY: Factory = {
  name: 'Ordinary factory',
  gathers: { metal: 100, gem: 100, platinum: 3700, drop: 335, undead: 205, block: 65, log: 34, crop: 20, cluster: 2610, shard: 650 },
  pays: {
    'auto table': 1, furnace: 1, 'blast furnace': 1, foundry: 1, chiller: 1, assembler: 1, centrifuge: 1, pulverizer: 1,
    'fragment forge': 1, refinery: 1, 'atomic forge': 1, accelerator: 1, 'coke oven': 1, laser: 1, goo: 1, cage: 1,
    condenser: 1, gathering: 1,
  },
  quenches: false,
  compacts: false,
  goo: { yield: 3.5, breakFe: 65 },
}

export const improved = (name: string, optimizations: Optimization[]): Factory =>
  ({ ...optimizations.reduce((factory, { improve }) => improve(factory), ORDINARY), name })

// What a player who knows the pack has built by the Advanced Table
const experienced = improved('Experienced player', OPTIMIZATIONS.filter(({ after }) => after === 'Early'))
const best = improved('Best factory', OPTIMIZATIONS)

export const FACTORIES = [ORDINARY, experienced, best]
