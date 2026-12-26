// Draws the pack's molten metals (startup_scripts/molten_metals.js): each alloy's own ingot with one half melted. The
// ingots come from the mods, so their jars have to be unpacked into a folder first, Minecraft's too for netherite's:
//   node tools/textures/molten.ts <folder holding assets/>
// Then run `packwiz refresh`.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { rgb } from '../cube-texture/index.ts'
import { decoded } from '../png/decode.ts'
import { png } from '../png/index.ts'
import type { Rgb } from '../png/index.ts'
import { mix, ramp, shade, SIZE } from './texture.ts'
import type { Texture } from './texture.ts'

const OUT = new URL('../../kubejs/assets/kubejs/textures/item/', import.meta.url)

// Each molten metal and its ingot's texture
const METALS = {
  bronze: 'railcraft/textures/item/bronze_ingot',
  brass: 'railcraft/textures/item/brass_ingot',
  invar: 'railcraft/textures/item/invar_ingot',
  black_iron: 'extendedcrafting/textures/item/black_iron_ingot',
  redstone: 'extendedcrafting/textures/item/redstone_ingot',
  ender: 'extendedcrafting/textures/item/ender_ingot',
  steel: 'oritech/textures/item/steel_ingot',
  electrum: 'oritech/textures/item/electrum_ingot',
  energite: 'oritech/textures/item/energite_ingot',
  biosteel: 'oritech/textures/item/biosteel_ingot',
  adamant: 'oritech/textures/item/adamant_ingot',
  duratium: 'oritech/textures/item/duratium_ingot',
  netherite: 'minecraft/textures/item/netherite_ingot',
  modularium: 'modular_machinery_reborn/textures/item/modularium',
}

// Modular Machinery draws modularium grey and colours it in game, by its general_casing_color
const TINTS: Record<string, Rgb> = { modularium: rgb('#FF4900') }

const EMBER = ramp('#6B1A08', '#B5320C', '#E8541A', '#FF8A2A', '#FFC24A', '#FFF0B0')

// The melted half, slumping into a puddle, as levels of the ramp. Dots keep the ingot, and underscores clear it. Every
// ingot has vanilla's outline.
const MELT = [
  '........________',
  '........________',
  '........________',
  '........________',
  '.......1________',
  '.......21_______',
  '.......41_______',
  '.......431______',
  '.......341______',
  '.......3431_____',
  '.......23431____',
  '.......2334311__',
  '.....1122334543_',
  '..11223333344431',
  '.122334333333221',
  '..1111111111111.',
]
// How far the ingot's own colour shows through where the melt starts, by column
const SEAM: Record<number, number> = { 7: 0.4 }

const tinted = (texture: Texture, tint: Rgb): Texture => (x, y) => {
  const pixel = texture(x, y)
  return pixel && {
    r: Math.round(pixel.r * tint.r / 255),
    g: Math.round(pixel.g * tint.g / 255),
    b: Math.round(pixel.b * tint.b / 255),
  }
}
const WHITE = rgb('#FFFFFF')

const melted = (ingot: Texture): Texture => (x, y) => {
  const mark = MELT[y]?.[x] ?? '.'
  if (mark === '_') return undefined
  const own = ingot(x, y)
  if (mark === '.') return own
  const molten = shade(EMBER, Number(mark))
  return own && molten ? mix(molten, own, SEAM[x] ?? 0) : molten
}

const source = process.argv[2]
if (source === undefined) throw new Error('Give the folder the mods are unpacked in')
Object.entries(METALS).forEach(([name, texture]) =>
  writeFileSync(new URL(`molten_${name}.png`, OUT), png({
    width: SIZE,
    height: SIZE,
    at: melted(tinted(decoded(readFileSync(join(source, 'assets', `${texture}.png`))), TINTS[name] ?? WHITE)),
  })))
