// A 16x16 texture, as a function of the pixel, and the ways to put textures together.
import { rgb } from '../cube-texture/index.ts'
import type { Pixel, Rgb } from '../png/index.ts'

export type Texture = (x: number, y: number) => Pixel
// Shades of one material, from dark to light.
export type Ramp = Rgb[]
export type Palette = Record<string, Rgb>

export const SIZE = 16

export const mix = (from: Rgb, to: Rgb, k: number): Rgb => ({
  r: Math.round(from.r + (to.r - from.r) * k),
  g: Math.round(from.g + (to.g - from.g) * k),
  b: Math.round(from.b + (to.b - from.b) * k),
})
export const ramp = (...shades: string[]): Ramp => shades.map(rgb)
// The shade at a level, held to the ramp's ends.
export const shade = (shades: Ramp, level: number): Pixel =>
  shades[Math.max(0, Math.min(shades.length - 1, Math.round(level)))]
// Six shades of a colour: shadows lean blue, highlights lean cream.
export const rampOf = (colour: Rgb): Ramp => {
  const night = rgb('#0C0A24'), day = rgb('#FFFBE8')
  return [mix(colour, night, 0.78), mix(colour, night, 0.55), mix(colour, night, 0.28), colour, mix(colour, day, 0.38), mix(colour, day, 0.8)]
}

// Rows of letters, each a colour of the palette. Anything not in it is transparent.
export const drawn = (rows: string[], palette: Palette): Texture => (x, y) => palette[rows[y]?.[x] ?? '']
// The first texture that has a pixel here.
export const stacked = (...textures: Texture[]): Texture => (x, y) =>
  textures.reduce<Pixel>((found, texture) => found ?? texture(x, y), undefined)
// Fills a texture in from its top left quarter, mirrored both ways.
export const mirrored = (rows: string[]): string[] => {
  const across = rows.map(row => row + [...row].reverse().join(''))
  return [...across, ...across.slice().reverse()]
}
