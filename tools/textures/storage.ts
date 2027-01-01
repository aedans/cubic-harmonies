// Storage blocks for things that come in small pieces.
import { rgb } from '../cube-texture/index.ts'
import type { Rgb } from '../png/index.ts'
import { random } from './random.ts'
import { ramp, rampOf, shade, SIZE } from './texture.ts'
import type { Palette, Ramp, Texture } from './texture.ts'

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
const powder = (shades: Ramp, seed: number): Texture => {
  const next = random(seed)
  const grains = Array.from({ length: SIZE * SIZE }, next)
  return (x, y) => {
    if (x === SIZE - 1 || y === SIZE - 1) return shade(shades, 2)
    if (x === 0 || y === 0) return shade(shades, 4)
    const grain = grains[y * SIZE + x] ?? 0
    return shade(shades, grain < 0.25 ? 2 : grain < 0.85 ? 3 : 4)
  }
}
export const blazePowder = powder(BLAZE, 11)
export const gunpowder = powder(ramp('#232327', '#34343A', '#4A4A51', '#5E5E66', '#7A7A83', '#9A9AA4'), 12)

// Scraps of flesh packed together: patches with a dark line between them, some gone green.
const FLESH = ramp('#3E1710', '#5E2618', '#863A22', '#A65230', '#C27448', '#D99B6C')
const ROT = ramp('#26270F', '#3A3D17', '#555A22', '#6F7530', '#8D9345', '#AEB367')
export const rottenFlesh: Texture = (() => {
  const next = random(13)
  const patches = Array.from({ length: 13 }, () => ({ x: next() * SIZE, y: next() * SIZE, shades: next() < 0.35 ? ROT : FLESH }))
  // The block tiles, so distances wrap round
  const apart = (a: number, b: number) => Math.min(Math.abs(a - b), SIZE - Math.abs(a - b))
  return (x, y) => {
    const [nearest, second] = patches
      .map(patch => ({ patch, distance: Math.hypot(apart(x, patch.x), apart(y, patch.y)) }))
      .sort((a, b) => a.distance - b.distance)
    if (!nearest || !second) return undefined
    const edge = second.distance - nearest.distance
    return shade(nearest.patch.shades, edge < 0.7 ? 1 : edge < 1.6 ? 2 : nearest.distance < 1.4 ? 4 : 3)
  }
})()

// Goo squeezed into a block: glossy lumps in a skin a shade darker, in each goo's own colours.
const lumps = (shades: Ramp, seed: number): Texture => {
  const next = random(seed)
  const centres = Array.from({ length: 9 }, (_, at) => ({
    x: (at % 3) * 5.3 + 1 + next() * 3, y: Math.floor(at / 3) * 5.3 + 1 + next() * 3, size: 2.4 + next(),
  }))
  return (x, y) => {
    if (x === SIZE - 1 || y === SIZE - 1) return shade(shades, 0)
    if (x === 0 || y === 0) return shade(shades, 2)
    const lump = centres.find(({ x: cx, y: cy, size }) => Math.hypot(x - cx, y - cy) < size)
    if (lump === undefined) return shade(shades, 1)
    const lit = (lump.x - x) + (lump.y - y)
    return shade(shades, lit > 2 ? 5 : lit > 0.5 ? 4 : lit > -2 ? 3 : 2)
  }
}
export const packedPrimogel = lumps(ramp('#34323D', '#494348', '#675F5E', '#7D7575', '#968790', '#9F98B7'), 14)
export const packedBlazebloom = lumps(ramp('#690000', '#9D0000', '#BF0000', '#E63300', '#FA7400', '#FFB600'), 15)

// Shells set in two rows of two, each a ridged dome.
const SHELL = ramp('#3F2A40', '#5F4060', '#7F5A80', '#9A739A', '#B791B6', '#D6B8D4')
const DOME = ['01111110', '14444431', '14555331', '13333321', '01111110', '13333321', '12222221', '01111110']
export const shulkerShells: Texture = (x, y) => shade(SHELL, Number(DOME[y % 8]?.[x % 8] ?? 0))

// Courses of ties laid crosswise in turn, showing their sides and then their ends.
export const woodenTies: Texture = (x, y) => {
  const u = x % 4, v = y % 4
  if (v === 3) return shade(TIE, 0)
  if (Math.floor(y / 4) % 2 === 0) return shade(TIE, x === (y < 8 ? 7 : 15) ? 0 : 4 - v)
  // End grain is paler, with a dark heart.
  return shade(TIE, u === 3 ? 0 : u === 1 && v === 1 ? 2 : 5 - (u === 2 || v === 2 ? 1 : 0))
}

// One large cut stone: a flat table in the middle, and four facets that catch the light from the top left.
export const cutGem = (colour: Rgb): Texture => {
  const shades = rampOf(colour)
  return (x, y) => {
    const right = SIZE - 1 - x, down = SIZE - 1 - y
    const depth = Math.min(x, y, right, down)
    if (depth === 0) return shade(shades, x === 0 || y === 0 ? 3 : 1)
    const lit = Math.min(x, y) <= Math.min(right, down)
    // Bright lines run along the facets' edges, and a glint crosses the table.
    if (depth < 5 && (x === y || x === down)) return shade(shades, lit ? 5 : 2)
    if (depth < 4) return shade(shades, y === depth ? 4 : x === depth ? 3 : right === depth ? 2 : 1)
    if (depth === 4) return shade(shades, lit ? 4 : 2)
    return shade(shades, x + y === 13 || x + y === 14 ? 4 : 3)
  }
}
