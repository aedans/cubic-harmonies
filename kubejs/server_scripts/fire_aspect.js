// priority: -10
// (after soul_shards.js, which adds some of the drops that burn)

// What Fire Aspect makes of drops, besides vanilla's cooked meat. It does a machine's job on the kill, so what a farm makes
// is up to its sword: a skeleton farm makes bones, or coal dust for carbon fibre, and a zombie farm rotten flesh, or solid
// biofuel, which the Centrifuge makes into plastic's Raw Biopolymer.
//
// Bones burn 1 time in 4 for each level, since coal dust is worth many of them. That goes on past Fire Aspect II, which gives
// Oritech's Enchanter something to do. Flesh burns half the time, or always from Fire Aspect II. Burning is on the kill itself, so a mob that burns to death gives
// its plain drops.

const SKELETONS = ['skeleton', 'stray', 'bogged', 'parched', 'wither_skeleton']
const ZOMBIES = ['zombie', 'husk', 'drowned', 'zombified_piglin']

// What burns into what, from which mobs, and the chance each level adds
const BURNT_DROPS = [
  { mobs: SKELETONS, drop: 'minecraft:bone', burnt: 'oritech:coal_dust', chance: 0.25 },
  { mobs: ZOMBIES, drop: 'minecraft:rotten_flesh', burnt: 'oritech:solid_biofuel', chance: 0.5 },
  { mobs: ['husk'], drop: 'minecraft:sand', burnt: 'minecraft:glass', chance: 1 },
  { mobs: ['parched'], drop: 'minecraft:red_sand', burnt: 'minecraft:glass', chance: 1 },
  { mobs: ['zombie_nautilus'], drop: 'minecraft:kelp', burnt: 'minecraft:dried_kelp', chance: 1 },
]

LootJS.modifiers(event => {
  BURNT_DROPS.forEach(burn => burn.mobs.forEach(mob => {
    event.addEntityModifier(`minecraft:${mob}`)
      .matchCustomCondition({
        condition: 'minecraft:random_chance_with_enchanted_bonus',
        enchantment: 'minecraft:fire_aspect',
        unenchanted_chance: 0,
        enchanted_chance: { type: 'minecraft:linear', base: burn.chance, per_level_above_first: burn.chance },
      })
      .replaceLoot(burn.drop, burn.burnt, true)
  }))
})
