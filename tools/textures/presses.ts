// The Compressor, a steel case whose plates close on a blue core, and the Decompressor, the same case opening on an amber
// one. The colours are the ones their multiblocks had.
import { rgb } from '../cube-texture/index.ts'
import { DARK, lit, pit, solid, STEEL } from './metals.ts'
import { relief } from './relief.ts'
import type { Materials } from './relief.ts'
import { mirrored } from './texture.ts'
import type { Texture } from './texture.ts'

// F frame, D dark plate, P pit, L light
const materials = (light: string): Materials => ({
  F: solid(STEEL, 3, 3), D: solid(DARK, 2, 3), P: pit, L: { ...lit(rgb(light)), level: () => 4 },
})

const IN = mirrored([
  'FFFFFFFF',
  'FFDDDDDD',
  'FDFDDDDD',
  'FDDFPPPP',
  'FDDPDDDD',
  'FDDPDDDD',
  'FDDPDDPP',
  'FDDPDDPL',
])
const OUT = mirrored([
  'FFFFFFFF',
  'FDDPPPPD',
  'FDDPLLPD',
  'FPPPLLPD',
  'FPLLPPDD',
  'FPLLPFDD',
  'FPPPDDFF',
  'FDDDDDFL',
])
const CLOSING = [
  'FFFFFFFFFFFFFFFF',
  'FDDDDDDDDDDDDDDF',
  'FDDDDDDDDDDDDDDF',
  'FDDDDDDDDDDDDDDF',
  'FFFFFFFFFFFFFFFF',
  'FPPPPPPPPPPPPPPF',
  'FPPPPPPPPPPPPPPF',
  'FPPPLLLLLLLLPPPF',
  'FPPPLLLLLLLLPPPF',
  'FPPPPPPPPPPPPPPF',
  'FPPPPPPPPPPPPPPF',
  'FFFFFFFFFFFFFFFF',
  'FDDDDDDDDDDDDDDF',
  'FDDDDDDDDDDDDDDF',
  'FDDDDDDDDDDDDDDF',
  'FFFFFFFFFFFFFFFF',
]
const OPENING = [
  'FFFFFFFFFFFFFFFF',
  'FDDDDDDDDDDDDDDF',
  'FFFFFFFFFFFFFFFF',
  'FPPPPPPPPPPPPPPF',
  'FPLLLPPLLPPLLLPF',
  'FPLLLPPLLPPLLLPF',
  'FPPPPPPPPPPPPPPF',
  'FPLLLPPLLPPLLLPF',
  'FPLLLPPLLPPLLLPF',
  'FPPPPPPPPPPPPPPF',
  'FPLLLPPLLPPLLLPF',
  'FPLLLPPLLPPLLLPF',
  'FPPPPPPPPPPPPPPF',
  'FFFFFFFFFFFFFFFF',
  'FDDDDDDDDDDDDDDF',
  'FFFFFFFFFFFFFFFF',
]

const faces = (top: string[], side: string[], light: string): Record<string, Texture> =>
  ({ top: relief(top, materials(light)), side: relief(side, materials(light)) })
export const compressor = faces(IN, CLOSING, '#4F7BFF')
export const decompressor = faces(OUT, OPENING, '#FFA23A')
