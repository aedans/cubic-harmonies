// The colours of Cube Tweaks' Pale Oak and Poplar Pipes. The game recolours Classic Pipes' cherry pipes with them as it loads
// (Cube Tweaks' assets/minecraft/atlases/blocks.json): each pixel of `cherry_pipe` turns into the one at the same place in the
// wood's palette, and colours that aren't there, like the fluid pipe's gold, stay.
import type { Rgb } from '../png/index.ts'
import { ramp } from './texture.ts'

// Cherry's shades from dark to light, as the pipes have them, and the darker ones of the fluid pipe's bands
const CHERRY = ramp('#C97D79', '#CD8580', '#D2898D', '#D68F93', '#D99499', '#DC989E', '#DF9CA4')
const CHERRY_BANDS = ramp('#A55D58', '#AA6165', '#AE676B', '#B16C71', '#B47076', '#B7747C')
// How much darker the bands are than the first six shades
const BAND_DEPTH = 36

// Each wood's seven shades are its planks', from Vanilla Backport
const WOODS = {
  pale_oak: ramp('#C0B2B2', '#C7B8B8', '#D2C6C7', '#DDCECD', '#E7E3E1', '#FAEFEE', '#FFFBF8'),
  poplar: ramp('#766665', '#7E6F6C', '#877974', '#91857B', '#9C9086', '#A79B8C', '#AAA191'),
}

const darker = ({ r, g, b }: Rgb): Rgb => ({ r: r - BAND_DEPTH, g: g - BAND_DEPTH, b: b - BAND_DEPTH })

export const woodPalettes: Record<string, Rgb[]> = {
  cherry_pipe: [...CHERRY, ...CHERRY_BANDS],
  ...Object.fromEntries(Object.entries(WOODS).map(([wood, shades]) =>
    [`${wood}_pipe`, [...shades, ...shades.slice(0, CHERRY_BANDS.length).map(darker)]])),
}
