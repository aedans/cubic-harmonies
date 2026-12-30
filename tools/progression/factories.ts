// The factories a goal is priced for. When new content improves a line, change what it costs the best one here.
import type { Machine } from './machines.ts'

export type Factory = {
  name: string
  // FE for each thing nothing here makes from something else
  raw: Record<string, number>
  // What it pays of each machine's listed FE, or undefined if it doesn't have one
  pays: Record<Machine, number | undefined>
  // Raw ore from each ore goo makes, and FE to break it
  goo: { yield: number; breakFe: number }
}
type Gathering = {
  // A raw ore from a Deep Drill, and platinum from a catalyst
  ore: number
  platinum: number
  // A common mob's drop, with its spawn, kill and move
  drop: number
  // A block of terrain, a log and a crop
  block: number
  log: number
  crop: number
  // An amethyst cluster from an Enderic Laser, broken by a Breaker or by the laser's own shot
  cluster: number
  shard: number
}

const each = (items: string[], fe: number) => Object.fromEntries(items.map(item => [item, fe]))

const HARMONICS = [
  'x_dipole', 'y_dipole', 'z_dipole', 'xy_quadrupole', 'yz_quadrupole', 'zx_quadrupole', 'x2_y2_quadrupole', 'z2_quadrupole',
  'xyz_octupole', 'x3_octupole', 'y3_octupole', 'z3_octupole', 'x_y2_z2_octupole', 'y_z2_x2_octupole', 'z_x2_y2_octupole',
  'harmonic_noise',
].map(name => `kubejs:${name}`)

const gathered = ({ ore, platinum, drop, block, log, crop, cluster, shard }: Gathering): Record<string, number> => ({
  ...each([
    'minecraft:raw_iron', 'minecraft:raw_copper', 'minecraft:raw_gold', 'oritech:raw_nickel', 'oritech:raw_uranium',
    'minecraft:coal', 'minecraft:diamond', 'minecraft:emerald', 'minecraft:quartz', 'railcraft:coal_coke',
  ], ore),
  // An ore gives several
  ...each(['minecraft:redstone', 'minecraft:lapis_lazuli'], ore / 4),
  'oritech:raw_platinum': platinum,
  'minecraft:ancient_debris': ore * 6,
  ...each([
    'minecraft:rotten_flesh', 'minecraft:gunpowder', 'minecraft:bone', 'minecraft:blaze_powder', 'minecraft:string',
    'minecraft:slime_ball',
  ], drop),
  'minecraft:ender_pearl': drop * 3,
  'minecraft:wither_skeleton_skull': drop * 40,
  ...each([
    'minecraft:soul_sand', 'minecraft:soul_soil', 'minecraft:glowstone', 'minecraft:sand', 'minecraft:end_stone',
    'minecraft:cobblestone', 'minecraft:stone', 'minecraft:dirt', 'minecraft:sculk',
  ], block),
  'minecraft:glowstone_dust': block / 4,
  'minecraft:oak_log': log,
  // Soaked in the creosote its own log makes
  'railcraft:wooden_tie': log + 230,
  ...each(['minecraft:wheat', 'minecraft:sugar', 'minecraft:nether_wart'], crop),
  'minecraft:black_dye': crop * 2,
  'minecraft:amethyst_cluster': cluster,
  'minecraft:amethyst_shard': shard,
  'minecraft:water_bucket': 5,
  'minecraft:lava_bucket': 55,
  'minecraft:obsidian': 60,
  // It isn't used up
  'projecte:philosophers_stone': 0,
  // The Cube makes these, and the Black Hole's FE comes from a battery bank
  ...each([...HARMONICS, 'oritech:black_hole_block'], 0),
})

// Automated and nothing more: drills fed by lasers, mobs left where they spawn, an unenchanted Dark Matter Sword, water for
// molten metal, Peltier Elements, and catalysts from the Advanced Table
const ordinary: Factory = {
  name: 'Ordinary factory',
  raw: gathered({ ore: 100, platinum: 3700, drop: 205, block: 65, log: 60, crop: 20, cluster: 5185, shard: 1300 }),
  pays: {
    'auto table': 1, furnace: 1, 'blast furnace': 1, foundry: 1, chiller: undefined, assembler: 1, centrifuge: 1,
    pulverizer: 1, 'fragment forge': 1, refinery: 1, 'atomic forge': 1, accelerator: 1, 'coke oven': 1, laser: 1, goo: 1,
    cage: 1, condenser: 1, gathering: 1,
  },
  goo: { yield: 3.5, breakFe: 65 },
}

// Every optimization: Orests or batteries at the drills, Fortune, herding, enchanted swords, the Foundry and Chiller in their home
// climates, matter furnaces on plain fuel, and catalysts from turbofuel. Efficiency Addons are taken as half off.
const best: Factory = {
  name: 'Best factory',
  raw: gathered({ ore: 15, platinum: 1160, drop: 70, block: 25, log: 30, crop: 6, cluster: 2585, shard: 300 }),
  pays: {
    ...ordinary.pays,
    furnace: 0.075, foundry: 0.125, chiller: 0.125, assembler: 0.5, centrifuge: 0.5, pulverizer: 0.5, 'fragment forge': 0.5,
    refinery: 0.5, 'atomic forge': 0.5,
  },
  goo: { yield: 10.5, breakFe: 25 },
}

// Buys everything with EMC, to compare
const condensing: Factory = {
  name: 'Condensed',
  raw: {},
  pays: {
    'auto table': undefined, furnace: undefined, 'blast furnace': undefined, foundry: undefined, chiller: undefined,
    assembler: undefined, centrifuge: undefined, pulverizer: undefined, 'fragment forge': undefined, refinery: undefined,
    'atomic forge': undefined, accelerator: undefined, 'coke oven': undefined, laser: undefined, goo: undefined, cage: undefined,
    condenser: 1, gathering: undefined,
  },
  goo: { yield: 1, breakFe: 0 },
}

export const FACTORIES = [ordinary, best, condensing]
