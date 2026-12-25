// The Orests' plants: leaves and saplings that carry ore.
import { rgb } from '../cube-texture/index.ts'
import { random } from './random.ts'
import type { Random } from './random.ts'
import { drawn, ramp, shade, SIZE } from './texture.ts'
import type { Palette, Ramp, Texture } from './texture.ts'
import type { Pixel } from '../png/index.ts'

type Gem = { x: number; y: number; ramp: Ramp }

const LEAF = ramp('#16302B', '#214A3D', '#2F6850', '#458A66', '#6BB088')
const WART = ramp('#0E3338', '#14484B', '#1A5E5E', '#237876', '#369A92')

const DIAMOND = ramp('#1C8C8C', '#4AEDD9', '#D8FFF8'), GOLD = ramp('#B26411', '#FCDB3A', '#FFFFC0')
const REDSTONE = ramp('#7A0505', '#F0301C', '#FFA890'), IRON = ramp('#8A6A55', '#DFB99B', '#FFEFE2')
const QUARTZ = ramp('#A08A80', '#EAE0D6', '#FFFFFF'), DEBRIS = ramp('#4A2E26', '#9A6A56', '#D8A890')

// A gem is a 2x2 nugget, dark at the bottom right and bright at the top left, and wraps at the edges.
const gemAt = (gems: Gem[], x: number, y: number): Pixel => {
  const gem = gems.find(g => (x - g.x + SIZE) % SIZE < 2 && (y - g.y + SIZE) % SIZE < 2)
  return gem && shade(gem.ramp, 2 - ((x - gem.x + SIZE) % SIZE) - ((y - gem.y + SIZE) % SIZE))
}

// One leaf: a 4x3 blob lit from the top left, or its mirror image. Levels, and dots for nothing
const LEAVES = [['.32.', '4321', '.21.'], ['.23.', '1234', '.12.'], ['.3.', '432', '321', '.1.']]

const foliage = (next: Random, count: number): (number | undefined)[] => {
  const levels: (number | undefined)[] = Array.from({ length: SIZE * SIZE }, () => undefined)
  Array.from({ length: count }).forEach((_, i) => {
    const leaf = LEAVES[Math.floor(next() * LEAVES.length)] ?? []
    const left = Math.floor(next() * SIZE), top = Math.floor(next() * SIZE)
    // Leaves drawn later are nearer, so lighter.
    const depth = i < count * 0.45 ? -1.6 : i < count * 0.75 ? -0.7 : 0
    leaf.forEach((row, dy) => [...row].forEach((level, dx) => {
      if (level !== '.') levels[((top + dy) % SIZE) * SIZE + ((left + dx) % SIZE)] = Number(level) + depth
    }))
  })
  return levels
}

export const oreLeaves: Texture = (() => {
  const levels = foliage(random(21), 46)
  const gems: Gem[] = [
    { x: 3, y: 2, ramp: DIAMOND }, { x: 11, y: 4, ramp: GOLD }, { x: 6, y: 8, ramp: REDSTONE },
    { x: 13, y: 10, ramp: IRON }, { x: 2, y: 12, ramp: GOLD }, { x: 9, y: 13, ramp: DIAMOND },
  ]
  return (x, y) => {
    const level = levels[y * SIZE + x]
    return gemAt(gems, x, y) ?? (level === undefined ? undefined : shade(LEAF, level))
  }
})()

// A fungus's hat: solid, with threads that run down it.
export const netherOreLeaves: Texture = (() => {
  const next = random(33)
  const threads = Array.from({ length: 26 }, () =>
    ({ x: Math.floor(next() * SIZE), y: Math.floor(next() * SIZE), length: 2 + Math.floor(next() * 4), level: next() < 0.45 ? 0 : 3 }))
  const gems: Gem[] = [
    { x: 2, y: 3, ramp: QUARTZ }, { x: 10, y: 1, ramp: GOLD }, { x: 6, y: 7, ramp: DEBRIS },
    { x: 13, y: 8, ramp: QUARTZ }, { x: 3, y: 12, ramp: GOLD }, { x: 9, y: 13, ramp: QUARTZ },
  ]
  return (x, y) => {
    const thread = threads.find(t => t.x === x && (y - t.y + SIZE) % SIZE < t.length)
    const tip = thread && thread.level === 3 && y === thread.y
    return gemAt(gems, x, y) ?? shade(WART, thread ? thread.level + (tip ? 1 : 0) : 1.6)
  }
})()

const SAPLING: Palette = {
  a: rgb('#16302B'), b: rgb('#2F6850'), c: rgb('#458A66'), d: rgb('#6BB088'),
  s: rgb('#4A4A4E'), t: rgb('#77777B'), u: rgb('#A2A2A4'),
  D: rgb('#4AEDD9'), G: rgb('#FCDB3A'), R: rgb('#F0301C'), I: rgb('#DFB99B'), W: rgb('#F4FFFC'),
}
export const oreSapling = drawn([
  '................',
  '.....dddddd.....',
  '....dcccccca....',
  '...dcWDccGccb...',
  '...dcDDcccccb...',
  '...ccccccRccb...',
  '...cGccccccba...',
  '...bcccIccWDa...',
  '....bbcccbDa....',
  '.....aabbaa.....',
  '......utts......',
  '......utts......',
  '......utts......',
  '......utts......',
  '.....uuttss.....',
  '................',
], SAPLING)

const FUNGUS: Palette = {
  a: rgb('#0E3338'), b: rgb('#1A5E5E'), c: rgb('#237876'), d: rgb('#369A92'),
  s: rgb('#3A1518'), t: rgb('#612729'), u: rgb('#854042'),
  Q: rgb('#EAE0D6'), W: rgb('#FFFFFF'), G: rgb('#FCDB3A'), g: rgb('#B26411'),
}
export const netherOreSapling = drawn([
  '................',
  '................',
  '.....dddddd.....',
  '...ddccccccbb...',
  '..dccWQccccccb..',
  '..dccQQcccGgcb..',
  '..dcccccccggcb..',
  '..bbbbbbbbbbba..',
  '..aa..utts..aa..',
  '......utts......',
  '......utts......',
  '......utts......',
  '......utts......',
  '......utts......',
  '.....uuttss.....',
  '................',
], FUNGUS)
