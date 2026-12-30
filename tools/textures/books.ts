// The enchanted books Beautiful Enchanted Books has no texture for. The book is that mod's, by CERBON (Apache 2.0), with our
// emblems on it. The mod finds each by its enchantment, at assets/<namespace>/models/item/enchanted_book/<name>.json.
import { rgb } from '../cube-texture/index.ts'
import { drawn, stacked } from './texture.ts'
import type { Palette, Texture } from './texture.ts'

type Emblem = { left: number; top: number; rows: string[]; palette: Palette }

const paletteOf = (colours: Record<string, string>): Palette =>
  Object.fromEntries(Object.entries(colours).map(([letter, colour]) => [letter, rgb(colour)]))

const book = drawn([
  '................',
  '.........ooo....',
  '.......ooecco...',
  '.....ooeccccco..',
  '...ooecccdcccco.',
  'ooecscccccscccco',
  'oecccscccccdccbo',
  'ooeccdscccccbb5.',
  'ooWecdcsc##b9W9.',
  'keLWecccb#$WW9ob',
  '.keLWebb9Rr9obkk',
  '..keLW9WWrrbkk..',
  '...keLW9brqk....',
  '....kebbkq......',
  '.....kkk........',
  '................',
], paletteOf({
  // The cover: outline, edge, face, two shades of it, back and underside
  o: '#350300', e: '#62000D', c: '#7C0A00', s: '#670800', d: '#540800', b: '#4E0009', k: '#1B0200',
  // The pages
  L: '#D6D6D6', W: '#B7B7B7', 9: '#999999', 5: '#5B5B5B',
  // The clasp and its ribbon
  '#': '#D3A216', $: '#D4961A', R: '#A42C2B', r: '#892120', q: '#611414',
}))

const bookWith = ({ left, top, rows, palette }: Emblem): Texture => {
  const emblem = drawn(rows, palette)
  return stacked((x, y) => emblem(x - left, y - top), book)
}

export const books: Record<string, Texture> = {
  // A snowflake
  frostbite: bookWith({
    left: 5, top: 2,
    rows: ['...c...', '.c.w.c.', '..cwc..', 'cwwWwwc', '..cwc..', '.c.w.c.', '...c...'],
    palette: paletteOf({ c: '#6ACCE6', w: '#C8F4FF', W: '#FFFFFF' }),
  }),
  // Raindrops
  downpour: bookWith({
    left: 4, top: 1,
    rows: ['....b....', '....b...c', '...bcb..b', 'c..bcb...', 'b.bwccb..', '..bwccb..', '...bbb...'],
    palette: paletteOf({ b: '#2F6BE0', c: '#63A8FF', w: '#E4F4FF' }),
  }),
  // A slime
  rounding: bookWith({
    left: 4, top: 2,
    rows: ['.gggggg.', 'gGLGGGGg', 'gGKGGKGg', 'gGKGGKGg', 'gGGGKGGg', '.gggggg.'],
    palette: paletteOf({ g: '#3F8A35', G: '#73C262', L: '#C2F0B4', K: '#16330F' }),
  }),
  // A soul shard
  soul_stealer: bookWith({
    left: 5, top: 0,
    rows: ['...po..', '..pPVo.', '.pPLVVo', '.pPVKVo', '.oVLVVm', '.oVVVom', '..oVom.', '...om..'],
    palette: paletteOf({ p: '#FFC0C8', o: '#2A1238', P: '#B45CE8', V: '#7A2FC4', L: '#DDA0FF', K: '#3A1560', m: '#FF5CD0' }),
  }),
}
