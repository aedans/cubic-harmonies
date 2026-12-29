// Draws the colours Iron's Gems 'n Jewelry gives each material the pack adds to it (data/cube/irons_jewelry/material):
// seven pixels, the outline, a shadow, the face four times and the shadow again. Most are taken from the material's own
// texture, so the mods' jars have to be unpacked into a folder first:
//   node tools/textures/palettes.ts <folder holding assets/>
// Then run `packwiz refresh`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { rgb } from '../cube-texture/index.ts'
import { decoded } from '../png/decode.ts'
import { png } from '../png/index.ts'
import type { Rgb } from '../png/index.ts'
import { SIZE } from './texture.ts'
import type { Texture } from './texture.ts'

type Shades = { outline: Rgb; shadow: Rgb; face: Rgb }

const OUT = new URL('../../kubejs/assets/kubejs/textures/palettes/', import.meta.url)

const TEXTURES = {
  steel: 'oritech/textures/item/steel_ingot',
  tin: 'railcraft/textures/item/tin_ingot',
  zinc: 'railcraft/textures/item/zinc_ingot',
  nickel: 'oritech/textures/item/nickel_ingot',
  invar: 'railcraft/textures/item/invar_ingot',
  black_iron: 'extendedcrafting/textures/item/black_iron_ingot',
  redstone: 'extendedcrafting/textures/item/redstone_ingot',
  ender: 'extendedcrafting/textures/item/ender_ingot',
  ferricore: 'justdirethings/textures/item/ferricore_ingot',
  blazegold: 'justdirethings/textures/item/blazegold_ingot',
  eclipse_alloy: 'justdirethings/textures/item/eclipsealloy_ingot',
  electrum: 'oritech/textures/item/electrum_ingot',
  energite: 'oritech/textures/item/energite_ingot',
  biosteel: 'oritech/textures/item/biosteel_ingot',
  adamant: 'oritech/textures/item/adamant_ingot',
  duratium: 'oritech/textures/item/duratium_ingot',
  prometheum: 'oritech/textures/item/prometheum_ingot',
  celestigem: 'justdirethings/textures/item/celestigem',
  fluxite: 'oritech/textures/item/fluxite',
}
const DRAWN: Record<string, Shades> = {
  quartz: { outline: rgb('#6B5F58'), shadow: rgb('#B3A89D'), face: rgb('#EAE5DE') },
  time_crystal: { outline: rgb('#123B2A'), shadow: rgb('#1F8A5B'), face: rgb('#5BE39B') },
}

const brightness = ({ r, g, b }: Rgb) => 0.299 * r + 0.587 * g + 0.114 * b

const shadesOf = (texture: Texture): Shades => {
  const colours = Array.from({ length: SIZE * SIZE }, (_, i) => texture(i % SIZE, Math.floor(i / SIZE)))
    .filter(pixel => pixel !== undefined)
    .sort((a, b) => brightness(a) - brightness(b))
  const at = (share: number): Rgb => {
    const colour = colours[Math.floor(share * (colours.length - 1))]
    if (colour === undefined) throw new Error('The texture is empty')
    return colour
  }
  return { outline: at(0.1), shadow: at(0.4), face: at(0.75) }
}

const source = process.argv[2]
if (source === undefined) throw new Error('Give the folder the mods are unpacked in')
const palettes = {
  ...Object.fromEntries(Object.entries(TEXTURES).map(([name, texture]) =>
    [name, shadesOf(decoded(readFileSync(join(source, 'assets', `${texture}.png`))))])),
  ...DRAWN,
}
mkdirSync(OUT, { recursive: true })
Object.entries(palettes).forEach(([name, { outline, shadow, face }]) => {
  const row = [outline, shadow, face, face, face, face, shadow]
  writeFileSync(new URL(`${name}.png`, OUT), png({ width: row.length, height: 1, at: x => row[x] }))
})
