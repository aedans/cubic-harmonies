// The Rangefinders and their Tuner. Their screens show rings and no needle, since they tell how far a
// structure is and never which way.
import { rgb } from '../cube-texture/index.ts'
import { DARK, lit, pit, solid, STEEL } from './metals.ts'
import { relief } from './relief.ts'
import { drawn, mirrored, ramp, rampOf } from './texture.ts'
import type { Ramp, Texture } from './texture.ts'

type Look = { body: Ramp; screen: string }

const LOOKS = {
  orest: { body: ramp('#1D2226', '#3B444A', '#5B676E', '#87949B', '#BAC5CA'), screen: '#4AEDD9' },
  netherOrest: { body: ramp('#1F0A0D', '#421A1F', '#67292E', '#904045', '#C2696A'), screen: '#FFB02E' },
}

// k outline, 1 to 3 the body from dark to light, s screen, r ring, t the centre, w glint
const HANDHELD = [
  '................',
  '...........kk...',
  '..........kwrk..',
  '..kkkkkkkkkrrk..',
  '.k333333333k22k.',
  '.k3kkkkkkkkk22k.',
  '.k3kssrrrssk21k.',
  '.k3ksrsssrsk21k.',
  '.k3krssrssrk21k.',
  '.k3kssrsrssk21k.',
  '.k3kssstsssk21k.',
  '.k2kkkkkkkkk21k.',
  '.k22r2k1k12211k.',
  '.k211111111111k.',
  '..kkkkkkkkkkkk..',
  '................',
]
const handheld = ({ body: [k, one, two, three], screen }: Look): Texture => {
  const [dark, dim, , ring, bright, glint] = rampOf(rgb(screen))
  const colours = { k, 1: one, 2: two, 3: three, s: dark, r: ring, t: glint, w: bright, d: dim }
  return drawn(HANDHELD, Object.fromEntries(Object.entries(colours).flatMap(([key, colour]) => (colour ? [[key, colour]] : []))))
}

export const orestRangefinder = handheld(LOOKS.orest)
export const netherOrestRangefinder = handheld(LOOKS.netherOrest)

const SIGNAL = rgb(LOOKS.orest.screen)
const MATERIALS = {
  F: solid(STEEL, 3, 3),
  D: solid(DARK, 2, 2),
  B: solid(STEEL, 4, 4),
  P: pit,
  L: { ...lit(SIGNAL), level: () => 4 },
  l: { ...lit(SIGNAL), level: () => 2 },
}

// F frame, D casing, B bolt or knob, P pit, L light, l dim light
export const tunerTop = relief(mirrored([
  'FFFFFFFF',
  'FBFDDDDD',
  'FFDDPPPP',
  'FDDPPlll',
  'FDPPlPPP',
  'FDPlPPLL',
  'FDPlPLPP',
  'FDPlPLPL',
]), MATERIALS)

export const tunerSide = relief([
  'FFFFFFFFFFFFFFFF',
  'FBFFFFFFFFFFFFBF',
  'FDDDDDDDDDDDDDDF',
  'FDPPPPPPPPPPPPDF',
  'FDPPPLPPPPPPPPDF',
  'FDPPPLPPPLPPPPDF',
  'FDPPLPLPLPLPPPDF',
  'FDlLLPLPLPLLLlDF',
  'FDPPPPPLPPPPPPDF',
  'FDPPPPPLPPPPPPDF',
  'FDPPPPPPPPPPPPDF',
  'FDDDDDDDDDDDDDDF',
  'FDBBDBBDDLDLDlDF',
  'FDBBDBBDDDDDDDDF',
  'FBFFFFFFFFFFFFBF',
  'FFFFFFFFFFFFFFFF',
], MATERIALS)

export const tunerBottom = relief(mirrored([
  'FFFFFFFF',
  'FBFDDDDD',
  'FFDDDDDD',
  'FDDFFFFF',
  'FDDFDDDD',
  'FDDFDPPP',
  'FDDFDPPP',
  'FDDFDPPP',
]), MATERIALS)
