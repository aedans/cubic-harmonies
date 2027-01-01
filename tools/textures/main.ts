// Draws the still textures: the pack's harmonics, storage blocks and enchanted books, and Cube Tweaks' pipes, Orest
// plants, Rangefinders, uncrafters, Soul Infuser, compressors and gear labels, whose repo sits next to this one. Run from the pack with: nix develop -c node tools/textures/main.ts
// The flake pins Node, since its zlib decides the PNGs' bytes.
// Then run `packwiz refresh`, since the pack's index holds a hash of every file.
import { mkdirSync, writeFileSync } from 'node:fs'
import { COLOURS, rgb } from '../cube-texture/index.ts'
import { png } from '../png/index.ts'
import { books } from './books.ts'
import { coils } from './coils.ts'
import { harmonicCrown } from './crown.ts'
import { blastCharm, colouredPearls, silkCharm } from './drops.ts'
import { soulInfuser } from './infuser.ts'
import { damagedLabel, materialLabel, patternLabel, qualityLabel, undamagedLabel } from './labels.ts'
import { netherOreLeaves, netherOreSapling, oreLeaves, oreSapling } from './orest.ts'
import { chain, corners, cross, crossed, dipole, monopole, noise, plane, ringed } from './orbs.ts'
import { compressor, decompressor } from './presses.ts'
import { quartzPipe, stockSensorPipe, stockSensorPipeOn, stoppedPipeOverlay } from './pipes.ts'
import { netherOrestRangefinder, orestRangefinder, tunerBottom, tunerSide, tunerTop } from './rangefinders.ts'
import { resonator } from './resonators.ts'
import { blazePowder, cutGem, enderPearls, gunpowder, packedBlazebloom, packedPrimogel, rottenFlesh, shulkerShells, woodenTies } from './storage.ts'
import { SIZE } from './texture.ts'
import type { Texture } from './texture.ts'
import { precisionUncrafter, uncraftingTable } from './uncrafters.ts'
import { woodPalettes } from './woods.ts'

const PACK = new URL('../../kubejs/assets/kubejs/textures/', import.meta.url)
const TWEAKS = new URL('../../../ultracube-tweaks/src/main/resources/assets/cube_tweaks/textures/', import.meta.url)

const { red, green, blue, yellow, cyan, pink, orange, rose, lime, violet } = COLOURS

const named = (prefix: string, textures: Record<string, Texture>): Record<string, Texture> =>
  Object.fromEntries(Object.entries(textures).map(([name, texture]) => [`${prefix}_${name}`, texture]))

const pack: Record<string, Texture> = {
  'item/x_dipole': dipole.right(red),
  'item/y_dipole': dipole.up(green),
  'item/z_dipole': dipole.left(blue),
  'item/xy_quadrupole': plane(yellow),
  'item/yz_quadrupole': plane(cyan),
  'item/zx_quadrupole': plane(pink),
  'item/x2_y2_quadrupole': cross(green, red),
  'item/z2_quadrupole': ringed(blue, yellow),
  'item/x3_octupole': chain.right(rose),
  'item/y3_octupole': chain.up(lime),
  'item/z3_octupole': chain.left(violet),
  'item/xyz_octupole': corners(orange),
  'item/x_y2_z2_octupole': crossed(green, blue, red),
  'item/y_z2_x2_octupole': crossed(blue, red, green),
  'item/z_x2_y2_octupole': crossed(green, red, blue),
  'item/x_monopole': monopole(red),
  'item/y_monopole': monopole(green),
  'item/z_monopole': monopole(blue),
  'item/harmonic_noise': noise(4),
  'item/harmonic_crown': harmonicCrown,
  ...named('item/enchanted_book', books),
  ...named('block/dipole_coil', coils('dipole', { x: red, y: green, z: blue })),
  ...named('block/quadrupole_coil', coils('quadrupole', { xy: yellow, yz: cyan, zx: pink })),
  ...named('block/octupole_coil', coils('octupole', { xyz: orange })),
  // By the axis of the faces they're on: what goes in there is in startup_scripts/the_cube_harmonics_*.js.
  ...named('block/harmonic_resonator', {
    x: resonator('dipole', red), y: resonator('dipole', green), z: resonator('dipole', blue),
  }),
  ...named('block/quadrupole_resonator', {
    x: resonator('quadrupole', cyan), y: resonator('quadrupole', pink), z: resonator('quadrupole', yellow),
  }),
  ...named('block/octupole_resonator', {
    x: resonator('octupole', rose, orange), y: resonator('octupole', lime, orange), z: resonator('octupole', violet, orange),
  }),
  'block/blaze_powder_block': blazePowder,
  'block/ender_pearl_block': enderPearls,
  'block/wooden_tie_block': woodenTies,
  'block/rotten_flesh_block': rottenFlesh,
  'block/gunpowder_block': gunpowder,
  'block/shulker_shell_block': shulkerShells,
  'block/packed_goo_tier1': packedPrimogel,
  'block/packed_goo_tier2': packedBlazebloom,
  ...colouredPearls,
  'item/blast_charm': blastCharm,
  'item/silk_charm': silkCharm,
  'block/ruby_block': cutGem(rgb('#D8122A')),
  'block/sapphire_block': cutGem(rgb('#2350D8')),
  'block/topaz_block': cutGem(rgb('#F08A1C')),
  'block/moonstone_block': cutGem(rgb('#A9C4E6')),
  'block/peridot_block': cutGem(rgb('#7CC52E')),
  'block/onyx_block': cutGem(rgb('#3B3547')),
  'block/garnet_block': cutGem(rgb('#8E1F3C')),
}

const tweaks: Record<string, Texture> = {
  'block/quartz_pipe': quartzPipe,
  'block/stock_sensor_pipe': stockSensorPipe,
  'block/stock_sensor_pipe_on': stockSensorPipeOn,
  'block/stopped_pipe_overlay': stoppedPipeOverlay,
  'block/ore_leaves': oreLeaves,
  'block/nether_ore_leaves': netherOreLeaves,
  'block/ore_sapling': oreSapling,
  'block/nether_ore_sapling': netherOreSapling,
  'block/rangefinder_tuner_top': tunerTop,
  'block/rangefinder_tuner_side': tunerSide,
  'block/rangefinder_tuner_bottom': tunerBottom,
  ...named('block/uncrafting_table', uncraftingTable),
  ...named('block/precision_uncrafter', precisionUncrafter),
  ...named('block/soul_infuser', soulInfuser),
  ...named('block/compressor', compressor),
  ...named('block/decompressor', decompressor),
  'item/damaged_label': damagedLabel,
  'item/undamaged_label': undamagedLabel,
  'item/material_label': materialLabel,
  'item/pattern_label': patternLabel,
  'item/quality_label': qualityLabel,
  'item/orest_rangefinder': orestRangefinder,
  'item/nether_orest_rangefinder': netherOrestRangefinder,
}

const write = (folder: URL, textures: Record<string, Texture>) =>
  Object.entries(textures).forEach(([name, at]) =>
    writeFileSync(new URL(`${name}.png`, folder), png({ width: SIZE, height: SIZE, at })))

write(PACK, pack)
write(TWEAKS, tweaks)
mkdirSync(new URL('palettes/', TWEAKS), { recursive: true })
Object.entries(woodPalettes).forEach(([name, row]) =>
  writeFileSync(new URL(`palettes/${name}.png`, TWEAKS), png({ width: row.length, height: 1, at: x => row[x] })))
