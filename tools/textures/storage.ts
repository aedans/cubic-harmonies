// Storage blocks for things that come in small pieces.
import { rgb } from '../cube-texture/index.ts'
import { random } from './random.ts'
import { ramp, shade, SIZE } from './texture.ts'
import type { Palette, Texture } from './texture.ts'

const BLAZE = ramp('#A83A00', '#D66A00', '#F59A0C', '#FFC52E', '#FFE46A', '#FFFBC4')
const TIE = ramp('#1C120C', '#2E1F15', '#432E1F', '#59402C', '#71543B', '#8C6B4D')

const PEARL = [
  'b.dddd.b',
  '.dmmmmd.',
  'dmlhmmmd',
  'dmhkkmmd',
  'dmmkkkmd',
  'dmmmkmld',
  '.dmmlld.',
  'b.dddd.b',
]
const PEARL_COLOURS: Palette = {
  '.': rgb('#0A2E2B'), b: rgb('#0F3F3A'), d: rgb('#0F5148'), k: rgb('#05201F'),
  m: rgb('#258474'), l: rgb('#3FB79E'), h: rgb('#A6F2DC'),
}

export const enderPearls: Texture = (x, y) => PEARL_COLOURS[PEARL[y % 8]?.[x % 8] ?? '']

// Fine powder pressed into a block with a clean edge.
export const blazePowder: Texture = (() => {
  const next = random(11)
  const grains = Array.from({ length: SIZE * SIZE }, next)
  return (x, y) => {
    if (x === SIZE - 1 || y === SIZE - 1) return shade(BLAZE, 2)
    if (x === 0 || y === 0) return shade(BLAZE, 4)
    const grain = grains[y * SIZE + x] ?? 0
    return shade(BLAZE, grain < 0.25 ? 2 : grain < 0.85 ? 3 : 4)
  }
})()

// Courses of ties laid crosswise in turn, showing their sides and then their ends.
export const woodenTies: Texture = (x, y) => {
  const u = x % 4, v = y % 4
  if (v === 3) return shade(TIE, 0)
  if (Math.floor(y / 4) % 2 === 0) return shade(TIE, x === (y < 8 ? 7 : 15) ? 0 : 4 - v)
  // End grain is paler, with a dark heart.
  return shade(TIE, u === 3 ? 0 : u === 1 && v === 1 ? 2 : 5 - (u === 2 || v === 2 ? 1 : 0))
}
