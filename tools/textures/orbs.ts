// The harmonic items: one ball for each lobe, all shaded alike and placed symmetrically.
import type { Rgb } from '../png/index.ts'
import { random } from './random.ts'
import { mix, rampOf, shade, SIZE, stacked } from './texture.ts'
import type { Ramp, Texture } from './texture.ts'

// The square or box a ball fills, from its top left pixel
type Box = { x: number; y: number; width: number; height: number }

const NIGHT: Rgb = { r: 16, g: 12, b: 40 }
// Where a harmonic of one colour is below zero
const dimmed = (colour: Rgb) => mix(colour, NIGHT, 0.5)
const square = (x: number, y: number, size: number): Box => ({ x, y, width: size, height: size })

const ball = (box: Box, shades: Ramp): Texture => {
  const across = (x: number) => (x + 0.5 - box.x - box.width / 2) / (box.width / 2)
  const down = (y: number) => (y + 0.5 - box.y - box.height / 2) / (box.height / 2)
  const inside = (x: number, y: number) => across(x) ** 2 + down(y) ** 2 <= 1
  return (x, y) => {
    if (!inside(x, y)) return undefined
    const rim = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)
    if (rim) return shade(shades, 1)
    // From the top left at 1 to the bottom right at -1, the same on both sides of that diagonal
    const light = -(across(x) + down(y)) / 2
    return shade(shades, light > 0.45 ? 5 : light > 0.2 ? 4 : light > -0.3 ? 3 : 2)
  }
}
const balls = (boxes: Box[], colour: Rgb) => stacked(...boxes.map(box => ball(box, rampOf(colour))))

export const monopole = (colour: Rgb): Texture => balls([square(3, 3, 10)], colour)

// Along an axis as seen from above a corner: Y up, X down to the right, Z down to the left.
export const dipole = {
  up: (colour: Rgb) => stacked(
    balls([square(4, 0, 8)], colour), balls([square(4, 8, 8)], dimmed(colour))),
  right: (colour: Rgb) => stacked(
    balls([square(7, 7, 8)], colour), balls([square(1, 1, 8)], dimmed(colour))),
  left: (colour: Rgb) => stacked(
    balls([square(1, 7, 8)], colour), balls([square(7, 1, 8)], dimmed(colour))),
}

// Between two axes
export const plane = (colour: Rgb) => stacked(
  balls([square(8, 1, 7), square(1, 8, 7)], colour), balls([square(1, 1, 7), square(8, 8, 7)], dimmed(colour)))

// On two axes, which are pushed opposite ways
export const cross = (upDown: Rgb, leftRight: Rgb) => stacked(
  balls([square(5, 0, 6), square(5, 10, 6)], upDown), balls([square(0, 5, 6), square(10, 5, 6)], leftRight))
// The same four, seen along the third axis
export const crossed = (upDown: Rgb, leftRight: Rgb, along: Rgb) =>
  stacked(balls([square(6, 6, 4)], along), cross(upDown, leftRight))

// Two lobes with a ring round their waist
export const ringed = (lobe: Rgb, ring: Rgb) => stacked(
  balls([{ x: 1, y: 6, width: 14, height: 4 }], ring), balls([square(5, 0, 6), square(5, 10, 6)], lobe))

// Four lobes in line, taking turns
export const chain = {
  up: (colour: Rgb) => stacked(
    balls([{ x: 5, y: 0, width: 6, height: 5 }, square(6, 8, 4)], colour),
    balls([{ x: 5, y: 11, width: 6, height: 5 }, square(6, 4, 4)], dimmed(colour))),
  right: (colour: Rgb) => stacked(
    balls([square(11, 11, 5), square(4, 4, 4)], colour), balls([square(0, 0, 5), square(8, 8, 4)], dimmed(colour))),
  left: (colour: Rgb) => stacked(
    balls([square(0, 11, 5), square(8, 4, 4)], colour), balls([square(11, 0, 5), square(4, 8, 4)], dimmed(colour))),
}

// A cube's eight corners: the near four around the far four
export const corners = (colour: Rgb) => stacked(
  balls([square(10, 0, 6), square(0, 10, 6)], colour), balls([square(0, 0, 6), square(10, 10, 6)], dimmed(colour)),
  balls([square(4, 4, 4), square(8, 8, 4)], colour), balls([square(8, 4, 4), square(4, 8, 4)], dimmed(colour)))

// A grey ball of static
export const noise = (seed: number): Texture => {
  const next = random(seed)
  const grains = Array.from({ length: SIZE * SIZE }, () => 1 + Math.floor(next() * 4))
  const shades = rampOf({ r: 150, g: 150, b: 162 })
  const outline = ball(square(2, 2, 12), shades), inner = ball(square(3, 3, 10), shades)
  return (x, y) => (inner(x, y) ? shade(shades, grains[y * SIZE + x] ?? 0) : outline(x, y) && shade(shades, 0))
}
