// Pipe labels for sorting gear: a paper tag on a string, with a mark for what it matches.
import { rgb } from '../cube-texture/index.ts'
import { drawn, rampOf, stacked } from './texture.ts'
import type { Texture } from './texture.ts'

const TAG = [
  '................',
  '............ss..',
  '...........s..s.',
  '...kkkkkkkks..s.',
  '..kpppppppoks.s.',
  '.kpppppppo.oks..',
  '.kpppppppooopk..',
  '.kppppppppppdk..',
  '.kppppppppppdk..',
  '.kppppppppppdk..',
  '.kppppppppppdk..',
  '.kppppppppppdk..',
  '..kddddddddddk..',
  '...kkkkkkkkkk...',
  '................',
  '................',
]
const paper = drawn(TAG, {
  k: rgb('#4A3F2C'), p: rgb('#E3D5A8'), d: rgb('#B9A878'), o: rgb('#8C7A50'), s: rgb('#7A5B3A'),
})

// Marks sit on the paper from (4, 5), six rows of eight. h highlight, m middle, d dark
const LEFT = 4, TOP = 5
const marked = (mark: string[], colour: string): Texture => {
  const [, , dark, middle, light] = rampOf(rgb(colour))
  const at = drawn(mark, { ...(dark && { d: dark }), ...(middle && { m: middle }), ...(light && { h: light }) })
  return stacked((x, y) => at(x - LEFT, y - TOP), paper)
}

// A cracked shield, and a whole one
export const damagedLabel = marked(['mm.mm', 'mmd.m', 'm.dmm', '.mmdd', '..d..'], '#C23B2E')
export const undamagedLabel = marked(['hmmmm', 'hmmmd', 'hmmmd', '.mmd.', '..d..'], '#3E9B4F')
// An ingot, a ring and a star
export const materialLabel = marked(['.hhhhh.', 'hmmmmmd', 'mmmmmmd', 'ddddddd'], '#D99A1E')
export const patternLabel = marked(['..hh..', '.mmmm.', 'm....d', 'm....d', '.dddd.'], '#3C6FC4')
export const qualityLabel = marked(['..h..', 'hhmmd', '.mmd.', '.m.d.'], '#9A45C9')
