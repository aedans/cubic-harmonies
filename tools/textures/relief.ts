// Metalwork: a map of materials at different heights, lit from the top left.
import { shade } from './texture.ts'
import type { Ramp, Texture } from './texture.ts'

export type Material = {
  height: number
  // Whether its edges catch the light. Small or diagonal parts look ragged if they do.
  bevelled: boolean
  // The shade when flat, by position, for windings and grain
  level: (x: number, y: number) => number
  ramp: Ramp
}
export type Materials = Record<string, Material>

export const flat = (level: number) => () => level

export const relief = (rows: string[], materials: Materials): Texture => {
  const at = (x: number, y: number): Material | undefined => materials[rows[y]?.[x] ?? '']
  return (x, y) => {
    const here = at(x, y)
    if (!here) return undefined
    if (!here.bevelled) return shade(here.ramp, here.level(x, y))
    // Off the texture counts as lower, which rounds the block's edges.
    const rise = (dx: number, dy: number) => Math.sign(here.height - (at(x + dx, y + dy)?.height ?? -1))
    const light = Math.max(-1, Math.min(1, rise(-1, 0) + rise(0, -1) - rise(1, 0) - rise(0, 1)))
    return shade(here.ramp, here.level(x, y) + light)
  }
}
