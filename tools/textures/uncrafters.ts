// The Uncrafting Table, a nether brick bench with a grid coming apart on top, and the Precision Uncrafter, the same bench
// cased in steel with a blade over each cell.
import { rgb } from '../cube-texture/index.ts'
import { DARK, lit, pit, solid, STEEL } from './metals.ts'
import { relief } from './relief.ts'
import type { Materials } from './relief.ts'
import { mirrored, ramp } from './texture.ts'

const BRICK = ramp('#1A090C', '#2C1216', '#451B20', '#63272B', '#85383A', '#A9524F')
const WOOD = ramp('#24120E', '#3E2017', '#5C3122', '#7B4530', '#9A5D42', '#BC7F60')

// F frame, W work surface, P pit, L light, D inner casing
const TABLE: Materials = {
  F: solid(BRICK, 3, 3), W: solid(WOOD, 2, 3), P: pit, D: solid(BRICK, 2, 2), L: { ...lit(rgb('#FF9A2E')), level: () => 4 },
}
const PRECISION: Materials = {
  F: solid(STEEL, 3, 3), W: solid(DARK, 2, 3), P: pit, D: solid(STEEL, 2, 2), L: { ...lit(rgb('#6BE3FF')), level: () => 4 },
}

const TOP = mirrored([
  'FFFFFFFF',
  'FFWWWWWW',
  'FWWWWWWW',
  'FWWPPPWP',
  'FWWPPPWP',
  'FWWPPPWP',
  'FWWWWWWW',
  'FWWPPPWL',
])
const SIDE = [
  'FFFFFFFFFFFFFFFF',
  'FWWWWWWWWWWWWWWF',
  'FFFFFFFFFFFFFFFF',
  'FDDDDDDDDDDDDDDF',
  'FDPPPPPPPPPPPPDF',
  'FDPDDDPPPPDDDPDF',
  'FDPDDDPLLPDDDPDF',
  'FDPDDDPLLPDDDPDF',
  'FDPPPPPPPPPPPPDF',
  'FDDDDDDDDDDDDDDF',
  'FFFDDDDDDDDDDFFF',
  'FFFDDDDDDDDDDFFF',
  'FFFDDDDDDDDDDFFF',
  'FFFDDDDDDDDDDFFF',
  'FFFFFFFFFFFFFFFF',
  'FFFFFFFFFFFFFFFF',
]
const BOTTOM = mirrored(['FFFFFFFF', ...Array.from({ length: 7 }, () => 'FDDDDDDD')])

const faces = (materials: Materials) => ({
  top: relief(TOP, materials), side: relief(SIDE, materials), bottom: relief(BOTTOM, materials),
})
export const uncraftingTable = faces(TABLE)
export const precisionUncrafter = faces(PRECISION)
