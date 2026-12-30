// The Harmonic Crown: gold, with a harmonic's colour on each point and round the band.
import type { Rgb } from '../png/index.ts'
import { COLOURS, rgb } from '../cube-texture/index.ts'
import { drawn, mix } from './texture.ts'

const { red, green, blue, orange, violet } = COLOURS
const lit = (colour: Rgb) => mix(colour, rgb('#FFFBE8'), 0.35)

export const harmonicCrown = drawn([
  '................',
  '.......OO.......',
  '.......oo.......',
  '...GG..ll..BB...',
  '...gg.lmmd.bb...',
  'RR.ll.lmmd.ll.VV',
  'rr.lmmlmmdlmd.vv',
  'lllmmmmmmmmmmddd',
  'lmmmmmmmmmmmmmmd',
  'lmrmmgmmommbmmvd',
  'lmmmmmmmmmmmmmmd',
  'dddddddddddddddd',
  '.dddddddddddddd.',
  '................',
  '................',
  '................',
], {
  l: rgb('#FFE88A'), m: rgb('#E3AC2C'), d: rgb('#8F5E14'),
  R: lit(red), r: red, G: lit(green), g: green, O: lit(orange), o: orange, B: lit(blue), b: blue, V: lit(violet), v: violet,
})
