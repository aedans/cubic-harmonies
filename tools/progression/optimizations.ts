// Everything a player can build to spend less FE, as the change it makes to a factory. When new content improves a line,
// add it here. They multiply, so their order doesn't matter.
import type { Factory } from './factories.ts'
import type { Gathering } from './gathering.ts'
import type { Machine } from './machines.ts'

// The goal it comes after, or Early for what a player can have before the Advanced Table
export type Stage = 'Early' | 'Advanced Table' | 'Elite Table' | 'Ultimate Table'
export type Optimization = { name: string; after: Stage; improve: (factory: Factory) => Factory }

type Times<Key extends string> = Partial<Record<Key, number>>

const scaled = <Key extends string>(costs: Record<Key, number>, times: Times<Key>): Record<Key, number> => {
  const result = { ...costs }
  for (const key in times) result[key] = costs[key] * (times[key] ?? 1)
  return result
}
const gathering = (times: Times<keyof Gathering>) => (factory: Factory): Factory =>
  ({ ...factory, gathers: scaled(factory.gathers, times) })
const machines = (times: Times<Machine>) => (factory: Factory): Factory => ({ ...factory, pays: scaled(factory.pays, times) })
const goo = (times: Times<keyof Factory['goo']>) => (factory: Factory): Factory => ({ ...factory, goo: scaled(factory.goo, times) })
const both = (...improve: ((factory: Factory) => Factory)[]) => (factory: Factory): Factory =>
  improve.reduce((better, step) => step(better), factory)

export const OPTIMIZATIONS: Optimization[] = [
  // An Enderic Laser delivers half its FE
  { name: 'Batteries at the drills', after: 'Early', improve: gathering({ metal: 0.5, gem: 0.5 }) },
  { name: 'Herding mobs', after: 'Early', improve: gathering({ drop: 0.85, undead: 0.85 }) },
  { name: 'The right sword for each farm', after: 'Early', improve: gathering({ drop: 0.7, undead: 0.7 }) },
  { name: 'Sweeping Edge', after: 'Early', improve: gathering({ drop: 0.8, undead: 0.8 }) },
  { name: 'Looting', after: 'Early', improve: gathering({ drop: 0.55, undead: 0.55 }) },
  { name: 'Fortune III on goo and amethyst', after: 'Early', improve: both(goo({ yield: 2.2 }), gathering({ shard: 0.45 })) },
  { name: 'Efficiency on Breakers', after: 'Early', improve: both(goo({ breakFe: 0.4 }), gathering({ block: 0.4 })) },
  { name: 'Crops on goo soil', after: 'Early', improve: gathering({ crop: 0.3 }) },
  { name: 'Advanced Compacting Upgrades', after: 'Early', improve: factory => ({ ...factory, compacts: true }) },
  { name: 'Quenching in the Chiller', after: 'Early', improve: factory => ({ ...factory, quenches: true }) },
  { name: 'The Foundry in a hot biome', after: 'Early', improve: machines({ foundry: 0.125 }) },
  { name: 'The Chiller in a cold biome', after: 'Early', improve: machines({ chiller: 0.125 }) },
  // The Dark Matter Furnace doubles raw metal and burns plain fuel
  { name: 'Matter furnaces', after: 'Early', improve: both(machines({ furnace: 0.075 }), gathering({ metal: 0.5 })) },
  // Five on each, which takes Machine Extenders. Refineries and Atomic Forges have no room for any.
  {
    name: 'Efficiency Addons',
    after: 'Advanced Table',
    improve: machines({ foundry: 0.5, chiller: 0.5, assembler: 0.5, centrifuge: 0.5, pulverizer: 0.5, 'fragment forge': 0.5 }),
  },
  // Two hits for any common mob, in place of an Iron Sword's four. It takes Tier 3 Goo's Celestigems.
  { name: 'Dark Matter Swords', after: 'Advanced Table', improve: gathering({ drop: 0.61 }) },
  { name: 'Catalysts from turbofuel', after: 'Advanced Table', improve: gathering({ platinum: 0.31 }) },
  { name: 'Fortune past III', after: 'Advanced Table', improve: goo({ yield: 1.4 }) },
  { name: 'An Orest', after: 'Elite Table', improve: gathering({ metal: 0.3, gem: 0.3, platinum: 0.1 }) },
]
