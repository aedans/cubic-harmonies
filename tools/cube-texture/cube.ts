// The Cube's faces, and the direction each texel points in under Minecraft's default face UVs.
import type { Direction } from './harmonics.ts'

export type Face = 'north' | 'south' | 'east' | 'west' | 'up' | 'down'
export type Texel = { direction: Direction; border: boolean }

export const FACES: Face[] = ['north', 'south', 'east', 'west', 'up', 'down']
export const SIZE = 16

// u runs right and v runs down, both from -1 to 1.
const onFace = (face: Face, u: number, v: number): Direction => {
  switch (face) {
    case 'north': return { x: -u, y: -v, z: -1 }
    case 'south': return { x: u, y: -v, z: 1 }
    case 'east': return { x: 1, y: -v, z: -u }
    case 'west': return { x: -1, y: -v, z: u }
    case 'up': return { x: u, y: 1, z: v }
    case 'down': return { x: u, y: -1, z: -v }
  }
}

const texel = (face: Face, px: number, py: number): Texel => {
  const { x, y, z } = onFace(face, ((px + 0.5) * 2) / SIZE - 1, ((py + 0.5) * 2) / SIZE - 1)
  const length = Math.hypot(x, y, z)
  const edge = (p: number) => p === 0 || p === SIZE - 1
  return { direction: { x: x / length, y: y / length, z: z / length }, border: edge(px) || edge(py) }
}

// Row by row from the top left.
export const texels = (face: Face): Texel[] =>
  Array.from({ length: SIZE * SIZE }, (_, i) => texel(face, i % SIZE, Math.floor(i / SIZE)))
