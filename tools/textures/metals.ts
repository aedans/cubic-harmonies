// The materials the machines share.
import { rgb } from '../cube-texture/index.ts'
import type { Rgb } from '../png/index.ts'
import { flat } from './relief.ts'
import type { Material } from './relief.ts'
import { mix, ramp, rampOf, SIZE } from './texture.ts'
import type { Ramp } from './texture.ts'

export const COPPER = ramp('#5A2A1E', '#8A4430', '#B5603F', '#D9805A', '#F0A67C', '#FFD0AC')
export const SILVER = ramp('#3A4050', '#5F677B', '#8A93A6', '#B4BCCB', '#D6DCE6', '#F6F9FC')
export const DARK = ramp('#17131C', '#2A242F', '#40384A', '#594F66', '#786C88', '#A396B4')
export const STEEL = ramp('#1C1F29', '#2F3442', '#474E60', '#656E84', '#8C96AC', '#BAC4D6')
const PIT = ramp('#0D0E15', '#171923', '#222633')

export const solid = (shades: Ramp, height: number, level = 2): Material => ({ height, bevelled: true, level: flat(level), ramp: shades })
export const even = (shades: Ramp, level: number): Material => ({ height: 2, bevelled: false, level: flat(level), ramp: shades })
export const pit: Material = { ...even(PIT, 1), height: 0 }
// Wire side by side: a bright and a dark line in turn, along `wires`.
export const wound = (shades: Ramp, wires: (x: number, y: number) => number): Material =>
  ({ height: 2, bevelled: false, ramp: shades, level: (x, y) => (wires(x, y) % 2 === 0 ? 3 : 1) })

// Light that fades from the texture's centre. The pit's height, so it sinks between the poles.
export const lit = (colour: Rgb): Material => ({
  height: 0,
  bevelled: false,
  ramp: rampOf(colour),
  level: (x, y) => 4.9 - Math.hypot(x - (SIZE - 1) / 2, y - (SIZE - 1) / 2) * 0.55,
})
// A lamp that's off.
export const unlit: Material = {
  height: 0,
  bevelled: false,
  ramp: [rgb('#08080C'), rgb('#101017'), mix(rgb('#101017'), rgb('#3A3A4C'), 0.35)],
  level: (x, y) => (Math.hypot(x - (SIZE - 1) / 2, y - (SIZE - 1) / 2) < 2 ? 2 : 1),
}
