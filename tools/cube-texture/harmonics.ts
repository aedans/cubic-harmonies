// The fifteen harmonics of The Cube, as functions of a direction out of its centre.

import type { Rgb } from '../png/index.ts'

export type Direction = { x: number; y: number; z: number }
// One colour that dims where the harmonic is pushed below zero, or two equally bright halves.
export type Tint =
  | { kind: 'single'; colour: Rgb }
  | { kind: 'split'; positive: Rgb; negative: Rgb }
export type Harmonic = { name: string; value: (d: Direction) => number; tint: Tint }

export const rgb = (hex: string): Rgb => {
  const n = parseInt(hex.slice(1), 16)
  return { r: n >> 16, g: (n >> 8) & 255, b: n & 255 }
}

// A colour stands for an axis. The item icons use the same ones.
export const COLOURS = {
  red: rgb('#F94343'), green: rgb('#50E559'), blue: rgb('#437CF9'),
  yellow: rgb('#FFE639'), cyan: rgb('#39F0F9'), pink: rgb('#F04CF0'), orange: rgb('#FF9A3C'),
  rose: rgb('#FF5C8A'), lime: rgb('#B4F046'), violet: rgb('#8A6CFF'),
}

const single = (name: string, colour: Rgb, value: Harmonic['value']): Harmonic =>
  ({ name, value, tint: { kind: 'single', colour } })
const split = (name: string, positive: Rgb, negative: Rgb, value: Harmonic['value']): Harmonic =>
  ({ name, value, tint: { kind: 'split', positive, negative } })

// In the order they take their turns, with the same shapes next to each other.
export const HARMONICS: Harmonic[] = [
  single('X', COLOURS.red, ({ x }) => x),
  single('Y', COLOURS.green, ({ y }) => y),
  single('Z', COLOURS.blue, ({ z }) => z),
  single('YZ', COLOURS.cyan, ({ y, z }) => y * z),
  single('ZX', COLOURS.pink, ({ x, z }) => z * x),
  single('XY', COLOURS.yellow, ({ x, y }) => x * y),
  split('X²−Y²', COLOURS.red, COLOURS.green, ({ x, y }) => x * x - y * y),
  split('Z²', COLOURS.blue, COLOURS.yellow, ({ z }) => 3 * z * z - 1),
  single('Z³', COLOURS.violet, ({ z }) => 5 * z ** 3 - 3 * z),
  single('X³', COLOURS.rose, ({ x }) => 5 * x ** 3 - 3 * x),
  single('Y³', COLOURS.lime, ({ y }) => 5 * y ** 3 - 3 * y),
  single('XYZ', COLOURS.orange, ({ x, y, z }) => x * y * z),
  split('Z(X²−Y²)', COLOURS.red, COLOURS.green, ({ x, y, z }) => z * (x * x - y * y)),
  split('X(Y²−Z²)', COLOURS.green, COLOURS.blue, ({ x, y, z }) => x * (y * y - z * z)),
  split('Y(Z²−X²)', COLOURS.blue, COLOURS.red, ({ x, y, z }) => y * (z * z - x * x)),
]
