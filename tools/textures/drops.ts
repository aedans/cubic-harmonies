// What only mobs drop: ender pearls in 16 colors, and the charms creepers and spiders carry.
import { rgb } from '../cube-texture/index.ts'
import { drawn, rampOf } from './texture.ts'
import type { Palette, Texture } from './texture.ts'

// Levels of a colour's ramp, from dark to light
const levels = (colour: string): Palette =>
  Object.fromEntries(rampOf(rgb(colour)).map((shade, level) => [String(level), shade]))

const PEARL = [
  '................',
  '................',
  '.....111111.....',
  '...1133333311...',
  '...1344333321...',
  '..134543333321..',
  '..134433223321..',
  '..133332112321..',
  '..133321001221..',
  '..133321001221..',
  '..123332112221..',
  '...1233322221...',
  '...1122222211...',
  '.....111111.....',
  '................',
  '................',
]
const DYES = {
  white: '#E4E8EA', orange: '#F07A14', magenta: '#C24BB8', light_blue: '#45B4DC', yellow: '#F6C62C', lime: '#78C21F',
  pink: '#EE8FAE', gray: '#4A5054', light_gray: '#94948C', cyan: '#168F96', purple: '#7E2CAE', blue: '#383FA2',
  brown: '#784A2A', green: '#57721C', red: '#A62A24', black: '#25252B',
}
export const colouredPearls: Record<string, Texture> =
  Object.fromEntries(Object.entries(DYES).map(([dye, colour]) => [`item/${dye}_ender_pearl`, drawn(PEARL, levels(colour))]))

const CORD = { s: rgb('#5B4632'), t: rgb('#8A6C4C') }
// A creeper's face on a clay disc, with a short fuse
export const blastCharm = drawn([
  '......s..t......',
  '.....s....t.....',
  '.....s....t.....',
  '......s..t......',
  '.......11.......',
  '.....114411.....',
  '....13443321....',
  '...1300330021...',
  '...1300330021...',
  '...1333003321...',
  '...1330000321...',
  '...1230000221...',
  '....12022021....',
  '.....112211.....',
  '.......11.......',
  '................',
], { ...levels('#5CB84A'), ...CORD })
// A web strung across a ring
export const silkCharm = drawn([
  '......s..t......',
  '.....s....t.....',
  '.....s....t.....',
  '......s..t......',
  '.....111111.....',
  '....1..44..1....',
  '...14..4..441...',
  '...1.4444444.1..',
  '...1..4.4.4..1..',
  '...144444444.1..',
  '...1..4.4.4..1..',
  '...1.4444444.1..',
  '...14..4..441...',
  '....1..44..1....',
  '.....111111.....',
  '................',
], { ...levels('#B9BCC8'), ...CORD })
