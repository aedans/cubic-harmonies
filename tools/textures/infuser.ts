// The Soul Infuser: a soul sand case banded in corrupted metal, with a shard's glow in a well on top and in its window.
import { rgb } from '../cube-texture/index.ts'
import { lit, pit, solid } from './metals.ts'
import { relief } from './relief.ts'
import type { Materials } from './relief.ts'
import { mirrored, ramp } from './texture.ts'

const SAND = ramp('#1C130E', '#2E2018', '#443125', '#5B4535', '#745B48', '#90755E')
const CORRUPTED = ramp('#0E0A16', '#1C1429', '#2E2142', '#45325F', '#5F487F', '#8066A4')

// F frame, S sand, P pit, L soul light
const MATERIALS: Materials = {
  F: solid(CORRUPTED, 3, 3), S: solid(SAND, 2, 3), P: pit, L: { ...lit(rgb('#4FE3EC')), level: () => 4 },
}

const TOP = mirrored([
  'FFFFFFFF',
  'FSSSSSSS',
  'FSFFFFFF',
  'FSFPPPPP',
  'FSFPPPPL',
  'FSFPPPLL',
  'FSFPPLLL',
  'FSFPLLLL',
])
const SIDE = [
  'FFFFFFFFFFFFFFFF',
  'FSSSSSSSSSSSSSSF',
  'FSSSSSFFFFSSSSSF',
  'FSSSSFPPPPFSSSSF',
  'FSSSFPPLLPPFSSSF',
  'FSSSFPPLLPPFSSSF',
  'FSSSFPLLLLPFSSSF',
  'FSSSFPLLLLPFSSSF',
  'FSSSFPLLLLPFSSSF',
  'FSSSFPPLLPPFSSSF',
  'FSSSFPPLLPPFSSSF',
  'FSSSSFPPPPFSSSSF',
  'FSSSSSFFFFSSSSSF',
  'FSSSSSSSSSSSSSSF',
  'FSSSSSSSSSSSSSSF',
  'FFFFFFFFFFFFFFFF',
]
const BOTTOM = mirrored(['FFFFFFFF', ...Array.from({ length: 7 }, () => 'FSSSSSSS')])

export const soulInfuser = {
  top: relief(TOP, MATERIALS), side: relief(SIDE, MATERIALS), bottom: relief(BOTTOM, MATERIALS),
}
