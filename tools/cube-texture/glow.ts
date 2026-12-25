// Turns the harmonics' strengths at one moment into the colour of a texel.
import { FACES, texels } from './cube.ts'
import type { Texel } from './cube.ts'
import { HARMONICS, rgb } from './harmonics.ts'
import type { Direction, Harmonic, Tint } from './harmonics.ts'
import { strength } from './motion.ts'
import type { Rgb } from '../png/index.ts'

type Balanced = { value: (d: Direction) => number; tint: Tint; soloStrength: number }
type Push = { amount: number; colour: Rgb; dims: boolean }

const VOID = rgb('#0B0F1E'), HOT = rgb('#FFFFFF'), FRAME = rgb('#2A3350')
// The total that counts as full brightness. A solo peaks at exactly this.
const FULL = 2.1 * Math.sqrt(HARMONICS.length)
// Coarse steps suit the pixel art and keep the files small.
const LEVELS = 6, HUES = 5, DIMS = 4
const SAMPLES = 8000

const channels = (f: (channel: keyof Rgb) => number): Rgb => ({ r: f('r'), g: f('g'), b: f('b') })
const mix = (from: Rgb, to: Rgb, k: number) => channels(c => Math.round(from[c] + (to[c] - from[c]) * k))
const stepped = (x: number, steps: number) => Math.round(x * steps) / steps

// Directions spread evenly over a sphere.
const sphere = Array.from({ length: SAMPLES }, (_, i): Direction => {
  const z = 1 - (2 * i + 1) / SAMPLES, r = Math.sqrt(1 - z * z), a = i * Math.PI * (3 - Math.sqrt(5))
  return { x: r * Math.cos(a), y: r * Math.sin(a), z }
})
const cubeDirections = FACES.flatMap(texels).map(t => t.direction)

// Scales a harmonic so that all of them are equally strong on average.
const balanced = ({ value, tint }: Harmonic): Balanced => {
  const scale = Math.SQRT2 / Math.sqrt(sphere.reduce((sum, d) => sum + value(d) ** 2, 0) / SAMPLES)
  const peak = scale * Math.max(...cubeDirections.map(d => Math.abs(value(d))))
  return { value: d => value(d) * scale, tint, soloStrength: FULL / peak }
}
const BALANCED = HARMONICS.map(balanced)

const colourAt = (tint: Tint, value: number): Rgb => {
  switch (tint.kind) {
    case 'single': return tint.colour
    case 'split': return value > 0 ? tint.positive : tint.negative
  }
}

const shade = (pushes: Push[]): Rgb => {
  const total = pushes.reduce((sum, p) => sum + p.amount, 0)
  // Only harmonics pushing the way the total goes give it colour, so every lit texel has one.
  const agreeing = pushes.filter(p => p.amount * total > 0).map(p => ({ ...p, weight: p.amount ** 2 }))
  const weight = agreeing.reduce((sum, p) => sum + p.weight, 0)
  if (weight === 0) return VOID
  const sum = channels(c => agreeing.reduce((s, p) => s + p.weight * p.colour[c], 0))
  const low = Math.min(sum.r, sum.g, sum.b) * 0.75, span = Math.max(sum.r, sum.g, sum.b) - low
  const colour = channels(c => Math.round(stepped((sum[c] - low) / span, HUES) * 255))
  const level = stepped(Math.min(1, Math.abs(total) / FULL), LEVELS)
  const dimmed = total < 0 ? agreeing.reduce((s, p) => s + (p.dims ? p.weight : 0), 0) / weight : 0
  const bright = level < 0.7 ? mix(VOID, colour, level / 0.7) : mix(colour, HOT, (level - 0.7) * 1.6)
  return mix(bright, mix(VOID, colour, level * 0.45), stepped(dimmed, DIMS))
}

// The colour of one texel over the loop, as a function of progress from 0 to 1.
export const glow = ({ direction, border }: Texel) => {
  const parts = BALANCED.map(({ value, tint, soloStrength }) => {
    const here = value(direction)
    return { here, soloStrength, colour: colourAt(tint, here), dims: tint.kind === 'single' }
  })
  return (progress: number): Rgb => {
    const colour = shade(parts.map(({ here, soloStrength, colour, dims }, turn) => {
      const { drift, solo } = strength(progress, turn, parts.length)
      return { amount: here * (drift + soloStrength * solo), colour, dims }
    }))
    return border ? mix(colour, FRAME, 0.4) : colour
  }
}
