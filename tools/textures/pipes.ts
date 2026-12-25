// The Quartz Pipe: a quartz tube with a glowing conductor inside. Its model shows the middle 8 pixels of
// the texture, across for a pipe running sideways and down for one running up, and the middle
// square for the joint and the ends.
import { ramp, shade, SIZE } from './texture.ts'
import type { Texture } from './texture.ts'

// Quartz from dark to light, then the conductor's glow
const SHADES = ramp('#8F857E', '#CFC4BA', '#EDE6DE', '#3FA9BC', '#7FE3EE', '#E6FDFF')
// Shades from the middle of the tube out to its edge, and of the joint's rings
const TUBE = [4, 3, 2, 0], JOINT = [5, 4, 2, 0]
const HALF_WIDTH = 4

export const quartzPipe: Texture = (x, y) => {
  const across = Math.floor(Math.abs(x - (SIZE - 1) / 2)), down = Math.floor(Math.abs(y - (SIZE - 1) / 2))
  const outer = Math.max(across, down), inner = Math.min(across, down)
  // The corners, which only broken pieces show, are plain quartz.
  return shade(SHADES, (outer < HALF_WIDTH ? JOINT[outer] : TUBE[inner]) ?? 1)
}
