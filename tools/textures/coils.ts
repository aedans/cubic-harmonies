// Coils, as cross-sections of the magnets that make each field: two, four or eight wound poles
// around a gap that glows in the colour of the coil's state.
import { rgb } from '../cube-texture/index.ts'
import type { Rgb } from '../png/index.ts'
import { COPPER, DARK, even, lit, pit, SILVER, solid, STEEL, unlit, wound } from './metals.ts'
import { relief } from './relief.ts'
import type { Material, Materials } from './relief.ts'
import { mirrored } from './texture.ts'
import type { Ramp, Texture } from './texture.ts'

export type Degree = 'dipole' | 'quadrupole' | 'octupole'
type Magnet = { quarter: string[]; frame: Ramp; wires: (x: number, y: number) => number }

// F frame, S pole, T its tip, W winding, P pit, G gap
const MAGNETS: Record<Degree, Magnet> = {
  dipole: {
    quarter: [
      'FFFFFFFF',
      'FPPSSSSS',
      'FPWWWWWW',
      'FPWWWWWW',
      'FPPTTTTT',
      'FPGGGGGG',
      'FPGGGGGG',
      'FPGGGGGG',
    ],
    frame: COPPER,
    wires: x => Math.min(x, 15 - x),
  },
  quadrupole: {
    quarter: [
      'FFFFFFFF',
      'FSSWPPPP',
      'FSSSWPGG',
      'FWSSTGGG',
      'FPWTTGGG',
      'FPPGGGGG',
      'FPGGGGGG',
      'FPGGGGGG',
    ],
    frame: SILVER,
    wires: () => 0,
  },
  octupole: {
    quarter: [
      'FFFFFFFF',
      'FSWPPWSS',
      'FWSWPWSS',
      'FPWTGGTT',
      'FPPGGGGG',
      'FWWGGGGG',
      'FSSTGGGG',
      'FSSTGGGG',
    ],
    frame: DARK,
    wires: () => 0,
  },
}

const coil = (degree: Degree, gap: Material): Texture => {
  const { quarter, frame, wires } = MAGNETS[degree]
  const materials: Materials = { F: solid(frame, 3, 3), S: even(STEEL, 3), T: even(STEEL, 5), W: wound(COPPER, wires), P: pit, G: gap }
  return relief(mirrored(quarter), materials)
}

// The states every coil has, then the ones that glow in a harmonic's colour.
export const coils = (degree: Degree, colours: Record<string, Rgb>): Record<string, Texture> => ({
  out_of_range: coil(degree, unlit),
  unaligned: coil(degree, lit(rgb('#70707A'))),
  unmatched: coil(degree, lit(rgb('#E4E8F0'))),
  ...Object.fromEntries(Object.entries(colours).map(([state, colour]) => [state, coil(degree, lit(colour))])),
})
