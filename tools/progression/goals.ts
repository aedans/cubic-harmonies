// The pack's goals (docs/DESIGN.md, Progression), and the FE a player makes by the time they work on each.
import type { Part } from './prices.ts'

export type Goal = { name: string; fePerTick: number; parts: Part[] }

const CUBE = 50, WITH_DIPOLES = 150, WITH_QUADRUPOLES = 500, WITH_EVERY_HARMONIC = 2070

const part = (item: string, count = 1): Part => ({ item, count })

export const GOALS: Goal[] = [
  { name: 'Advanced Table', fePerTick: CUBE, parts: [part('extendedcrafting:advanced_table')] },
  { name: 'Dipoles', fePerTick: CUBE, parts: [part('kubejs:dipole_coil', 6), part('kubejs:harmonic_resonator')] },
  { name: 'Elite Table', fePerTick: WITH_DIPOLES, parts: [part('extendedcrafting:elite_table')] },
  // Each degree past the first leaves some of the lower coils unpaired, to make monopoles
  {
    name: 'Quadrupoles',
    fePerTick: WITH_DIPOLES,
    parts: [part('kubejs:quadrupole_coil', 12), part('kubejs:quadrupole_resonator'), part('kubejs:dipole_coil', 3)],
  },
  { name: 'Ultimate Table', fePerTick: WITH_QUADRUPOLES, parts: [part('extendedcrafting:ultimate_table')] },
  {
    name: 'Every harmonic',
    fePerTick: WITH_QUADRUPOLES,
    parts: [
      part('kubejs:octupole_coil', 8), part('kubejs:octupole_resonator'), part('kubejs:dipole_coil', 12), part('kubejs:harmonic_crown'),
    ],
  },
  { name: 'The second Cube', fePerTick: WITH_EVERY_HARMONIC, parts: [part('kubejs:the_cube')] },
]
