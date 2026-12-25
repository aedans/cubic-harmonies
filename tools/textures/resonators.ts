// Resonators: amethyst in a frame of their coil's metal, with a port on each face in the colour of the
// harmonics that go in there. The port has as many lights as the harmonic has lobes.
import type { Rgb } from '../png/index.ts'
import type { Degree } from './coils.ts'
import { COPPER, DARK, lit, pit, SILVER, solid } from './metals.ts'
import { relief } from './relief.ts'
import type { Material } from './relief.ts'
import { mirrored, ramp, SIZE } from './texture.ts'
import type { Ramp, Texture } from './texture.ts'

type Casing = { quarter: string[]; frame: Ramp }

const AMETHYST = ramp('#3B2468', '#54389A', '#7450C0', '#9A73DC', '#C3A0F2', '#F3DCFF')

// F frame, A amethyst, R the port's rim, P pit, L light, C light for what goes in anywhere
const CASINGS: Record<Degree, Casing> = {
  dipole: {
    quarter: [
      'FFFFFFFF',
      'FFFAAAAA',
      'FFAAAAAA',
      'FAAARRRR',
      'FAARPPPP',
      'FAARPLLP',
      'FAARLLLP',
      'FAARLLLP',
    ],
    frame: COPPER,
  },
  quadrupole: {
    quarter: [
      'FFFFFFFF',
      'FFFFAAAA',
      'FFFAAAAA',
      'FFAARRRR',
      'FAARPPPP',
      'FAARPLLP',
      'FAARPLLP',
      'FAARPPPP',
    ],
    frame: SILVER,
  },
  octupole: {
    quarter: [
      'FFFFFFFF',
      'FCCFAAAA',
      'FCFAAAAA',
      'FFAARRRR',
      'FAARPPPL',
      'FAARPLPL',
      'FAARPPPP',
      'FAARLLPP',
    ],
    frame: DARK,
  },
}

// Cut like a gem: a facet along each side and a pale one across each corner, lit from the top left.
const amethyst: Material = {
  height: 2,
  bevelled: false,
  ramp: AMETHYST,
  level: (x, y) => {
    const across = x - (SIZE - 1) / 2, down = y - (SIZE - 1) / 2
    if (Math.abs(Math.abs(across) - Math.abs(down)) < 2) return across + down < -4 ? 5 : across + down > 4 ? 1 : 3
    return Math.abs(across) > Math.abs(down) ? (across < 0 ? 4 : 2) : (down < 0 ? 4 : 2)
  },
}

export const resonator = (degree: Degree, port: Rgb, anywhere = port): Texture => {
  const { quarter, frame } = CASINGS[degree]
  return relief(mirrored(quarter), {
    F: solid(frame, 3, 3),
    A: amethyst,
    R: solid(frame, 3, 2),
    P: pit,
    L: { ...lit(port), level: () => 4 },
    C: { ...lit(anywhere), level: () => 4 },
  })
}
