// Draws The Cube's six animated faces. Run from anywhere with: node tools/cube-texture/main.ts
// Then run `packwiz refresh`, since the pack's index holds a hash of every file.
import { writeFileSync } from 'node:fs'
import { FACES, SIZE, texels } from './cube.ts'
import { glow } from './glow.ts'
import { HARMONICS, rgb } from './harmonics.ts'
import { BEAT_SECONDS } from './motion.ts'
import { png } from '../png/index.ts'

const TICKS_PER_FRAME = 2
const FRAMES = (HARMONICS.length * BEAT_SECONDS * 20) / TICKS_PER_FRAME
// Frames sit in a grid, read row by row, as one long strip would be too tall for a texture.
const COLUMNS = 40
const OUT = new URL('../../kubejs/assets/kubejs/textures/block/', import.meta.url)

for (const face of FACES) {
  const paint = texels(face).map(glow)
  const image = png({
    width: SIZE * COLUMNS,
    height: SIZE * Math.ceil(FRAMES / COLUMNS),
    at: (x, y) => {
      const frame = Math.floor(y / SIZE) * COLUMNS + Math.floor(x / SIZE)
      return paint[(y % SIZE) * SIZE + (x % SIZE)]?.(frame / FRAMES) ?? rgb('#000000')
    },
  })
  const file = new URL(`the_cube_${face}.png`, OUT)
  writeFileSync(file, image)
  writeFileSync(new URL(`${file.href}.mcmeta`),
    `${JSON.stringify({ animation: { width: SIZE, height: SIZE, frametime: TICKS_PER_FRAME } }, null, 2)}\n`)
}
