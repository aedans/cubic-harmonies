// The pipes Cube Tweaks adds. The Quartz Pipe: a quartz tube with a glowing conductor inside. Its model shows the middle 8 pixels of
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

// The Stock Sensor Pipe: a dark tube like Classic Pipes' networked pipes, with a redstone strip along it that lights
// while it gives a signal.
const CASING = ramp('#17171C', '#2A2A33', '#43434F')
const stockSensor = (strip: ReturnType<typeof ramp>): Texture => (x, y) => {
  const across = Math.floor(Math.abs(x - (SIZE - 1) / 2)), down = Math.floor(Math.abs(y - (SIZE - 1) / 2))
  const outer = Math.max(across, down), inner = Math.min(across, down)
  const from = outer < HALF_WIDTH ? outer : inner
  return from < 2 ? shade(strip, 1 - from) : shade(CASING, from === 2 ? 2 : (x + y) % 4 === 0 ? 1 : 0)
}
export const stockSensorPipe = stockSensor(ramp('#3D0A0A', '#6B1410'))
export const stockSensorPipeOn = stockSensor(ramp('#E0261A', '#FF9A84'))

// Drawn over a Classic Pipes logistics pipe that a redstone signal stops: a lit redstone band across each arm at both
// ends, the sensor's lit red with darker corners, leaving the pipe's own arrows between them. Only the arms show it,
// so the middle is clear.
const BAND = ramp('#6B1410', '#E0261A')
export const stoppedPipeOverlay: Texture = (x, y) => {
  const across = Math.min(x, SIZE - 1 - x), down = Math.min(y, SIZE - 1 - y)
  // Along an arm, how far from the block's edge; and across it, how far from the arm's side
  const [along, side] = across < HALF_WIDTH ? [across, down - HALF_WIDTH] : down < HALF_WIDTH ? [down, across - HALF_WIDTH] : [-1, -1]
  return (along === 0 || along === HALF_WIDTH - 1) && side >= 0 ? shade(BAND, side === 0 ? 0 : 1) : undefined
}
