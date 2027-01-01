// What a factory pays in FE for the things no recipe makes, each with everything it takes to get one.

export type Gathering = {
  // A raw metal and any other ore's drop, from a Deep Drill, and raw platinum, from a catalyst
  metal: number
  gem: number
  platinum: number
  // A common mob's drop, with its spawn, kill and move. The undead have their own, since Smite is an early way to kill them in two hits
  drop: number
  undead: number
  // A block of terrain, a log and a crop
  block: number
  log: number
  crop: number
  // An amethyst cluster grown by an Enderic Laser, and a shard from breaking one
  cluster: number
  shard: number
}

const each = (items: string[], fe: number) => Object.fromEntries(items.map(item => [item, fe]))

const HARMONICS = [
  'x_dipole', 'y_dipole', 'z_dipole', 'xy_quadrupole', 'yz_quadrupole', 'zx_quadrupole', 'x2_y2_quadrupole', 'z2_quadrupole',
  'xyz_octupole', 'x3_octupole', 'y3_octupole', 'z3_octupole', 'x_y2_z2_octupole', 'y_z2_x2_octupole', 'z_x2_y2_octupole',
  'harmonic_noise',
].map(name => `kubejs:${name}`)

export const gathered = ({ metal, gem, platinum, drop, undead, block, log, crop, cluster, shard }: Gathering): Record<string, number> => ({
  ...each(['minecraft:raw_iron', 'minecraft:raw_copper', 'minecraft:raw_gold', 'oritech:raw_nickel', 'oritech:raw_uranium'], metal),
  ...each(['minecraft:coal', 'minecraft:diamond', 'minecraft:emerald', 'minecraft:quartz', 'railcraft:coal_coke'], gem),
  // An ore gives several
  ...each(['minecraft:redstone', 'minecraft:lapis_lazuli'], gem / 4),
  'oritech:raw_platinum': platinum,
  // Found a few at a time
  'minecraft:ancient_debris': metal * 6,
  ...each([
    'minecraft:gunpowder', 'minecraft:blaze_powder', 'minecraft:string', 'minecraft:slime_ball',
  ], drop),
  ...each(['minecraft:rotten_flesh', 'minecraft:bone'], undead),
  // One in two kills, and endermen take twice the hits. A wither skeleton drops a skull once in 40.
  'minecraft:ender_pearl': drop * 3,
  'minecraft:wither_skeleton_skull': undead * 40,
  ...each([
    'minecraft:soul_sand', 'minecraft:soul_soil', 'minecraft:glowstone', 'minecraft:sand', 'minecraft:end_stone',
    'minecraft:cobblestone', 'minecraft:stone', 'minecraft:dirt', 'minecraft:sculk',
  ], block),
  'minecraft:glowstone_dust': block / 4,
  'minecraft:oak_log': log,
  // Half a plank, soaked in the creosote of a log and a third
  'railcraft:wooden_tie': log * 1.5 + 230,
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
