// The fifteen harmonics of The Cube, as functions of a direction out of its centre.

export type Direction = { x: number; y: number; z: number }
export type Rgb = { r: number; g: number; b: number }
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
const RED = rgb('#F94343'), GREEN = rgb('#50E559'), BLUE = rgb('#437CF9')
const YELLOW = rgb('#FFE639'), CYAN = rgb('#39F0F9'), PINK = rgb('#F04CF0'), ORANGE = rgb('#FF9A3C')
const ROSE = rgb('#FF5C8A'), LIME = rgb('#B4F046'), VIOLET = rgb('#8A6CFF')

const single = (name: string, colour: Rgb, value: Harmonic['value']): Harmonic =>
  ({ name, value, tint: { kind: 'single', colour } })
const split = (name: string, positive: Rgb, negative: Rgb, value: Harmonic['value']): Harmonic =>
  ({ name, value, tint: { kind: 'split', positive, negative } })

// In the order they take their turns, with the same shapes next to each other.
export const HARMONICS: Harmonic[] = [
  single('X', RED, ({ x }) => x),
  single('Y', GREEN, ({ y }) => y),
  single('Z', BLUE, ({ z }) => z),
  single('YZ', CYAN, ({ y, z }) => y * z),
  single('ZX', PINK, ({ x, z }) => z * x),
  single('XY', YELLOW, ({ x, y }) => x * y),
  split('X²−Y²', RED, GREEN, ({ x, y }) => x * x - y * y),
  split('Z²', BLUE, YELLOW, ({ z }) => 3 * z * z - 1),
  single('Z³', VIOLET, ({ z }) => 5 * z ** 3 - 3 * z),
  single('X³', ROSE, ({ x }) => 5 * x ** 3 - 3 * x),
  single('Y³', LIME, ({ y }) => 5 * y ** 3 - 3 * y),
  single('XYZ', ORANGE, ({ x, y, z }) => x * y * z),
  split('Z(X²−Y²)', RED, GREEN, ({ x, y, z }) => z * (x * x - y * y)),
  split('X(Y²−Z²)', GREEN, BLUE, ({ x, y, z }) => x * (y * y - z * z)),
  split('Y(Z²−X²)', BLUE, RED, ({ x, y, z }) => y * (z * z - x * x)),
]
