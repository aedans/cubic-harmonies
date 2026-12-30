// Soul Shards' materials are crafted by hand at a poor rate, or made in Oritech's machines at a
// better one. Nothing here needs Blazegold, so a Soul Cage can come before Tier 2 Goo
// (goo.js) and help farm its Blaze Powder. Corrupted Essence, which every other Soul Shards item
// is made from, is crafted from four lapis and two obsidian, or spun from one lapis in Just Dire Things'
// Polymorphic Fluid in the Centrifuge, so Soul Shards is made from lapis and soul sand, one from the overworld and one from the
// Nether. It isn't bones, which would take a mob farm to build the first mob farm. The Assembler makes a Corrupted Ingot from one
// iron, one Vile Dust and one Essence, a quarter of the dust and Essence crafting takes.
// Vile Dust is crafted from two double compressed soul sand or soul soil (Compress), or ground from
// one in the Pulverizer, or twice as much in the Fragmentor, in place of smelting them. Each level
// past double makes one more dust: more soul sand a dust, but fewer machine runs, so less FE.
//
// The Assembler makes a blank Soul Shard from one of each thing the structure takes, and cube-tweaks' Soul Infuser fills
// it with a mob's drops and FE. Each level of a Soul Stealer book is made from the one below and Corrupted Ingots. They go
// on a sword in a crafting grid (cube-tweaks), as shards of tier 2 or better combine in one, since there are no anvils.

const SOULS = ['minecraft/soul_sand', 'minecraft/soul_soil']

// The compression levels that grind into Vile Dust. Level n makes n - 1 in the Pulverizer and
// twice that in the Fragmentor.
const VILE_DUST_LEVELS = [2, 3, 4, 5]

// What the Soul Infuser takes for each mob's souls: a drop a soul to tier 1, then 4, 8, 16 and 32, so each tier's cage
// farms the next one. Rarer drops count as several. Each mob has its own, since a drop binds a blank shard to its mob, and
// those that share one in vanilla or rarely drop their own drop more of it here (EXTRA_SOUL_DROPS)
const SOUL_DROPS = {
  zombie: 'rotten_flesh', skeleton: 'bone', creeper: 'gunpowder', spider: 'string', cave_spider: 'spider_eye', slime: 'slime_ball',
  husk: 'sand', drowned: 'copper_ingot', stray: 'tipped_arrow', bogged: 'brown_mushroom', mooshroom: 'red_mushroom',
  phantom: 'phantom_membrane', guardian: 'prismarine_shard',
  parched: 'red_sand', camel_husk: 'cactus', zombie_horse: 'wheat', zombie_nautilus: 'kelp', creaking: 'resin_clump', sulfur_cube: 'sulfur',
  cow: 'beef', pig: 'porkchop', chicken: 'feather', sheep: 'mutton', rabbit: 'rabbit_hide', squid: 'ink_sac', glow_squid: 'glow_ink_sac',
  cod: 'cod', salmon: 'salmon', pufferfish: 'pufferfish', tropical_fish: 'tropical_fish',
  blaze: 'blaze_rod', magma_cube: 'magma_cream', hoglin: 'leather', zombified_piglin: 'gold_nugget', enderman: 'ender_pearl', shulker: 'shulker_shell',
}
const RARE_SOUL_DROPS = {
  ghast: { item: 'ghast_tear', worth: 2 },
  nautilus: { item: 'nautilus_shell', worth: 16 },
  wither_skeleton: { item: 'wither_skeleton_skull', worth: 16 },
}
// These drop 0 to 2 more of their item
const EXTRA_SOUL_DROPS = ['husk', 'drowned', 'bogged', 'mooshroom', 'parched', 'camel_husk', 'zombie_horse', 'zombie_nautilus', 'creaking', 'sulfur_cube']

LootJS.modifiers(event => {
  EXTRA_SOUL_DROPS.forEach(mob => {
    event.addEntityModifier(`minecraft:${mob}`).addLoot(LootEntry.of(`minecraft:${SOUL_DROPS[mob]}`).setCount([0, 2]))
  })
})

ServerEvents.generateData('after_mods', event => {
  const values = {}
  const add = (mob, item, more) => { values[`minecraft:${mob}`] = Object.assign({ item: `minecraft:${item}` }, more) }
  Object.keys(SOUL_DROPS).forEach(mob => add(mob, SOUL_DROPS[mob], {}))
  Object.keys(RARE_SOUL_DROPS).forEach(mob => add(mob, RARE_SOUL_DROPS[mob].item, { worth: RARE_SOUL_DROPS[mob].worth }))
  event.json('cube_tweaks:data_maps/entity_type/soul_drops', { values: values })
})

// Corrupted Ingots that raise a Soul Stealer book to each level from the one below, 16 in all for level V
const SOUL_STEALER_INGOTS = [2, 2, 3, 4, 5]
const soulStealerBook = level => level === 0 ? 'minecraft:book'
  : `minecraft:enchanted_book[stored_enchantments={levels:{"soulshards:soul_stealer":${level}}}]`

ServerEvents.recipes(event => {
  event.remove({ id: 'soulshards:corrupted_essence' })
  event.shapeless('soulshards:corrupted_essence', [
    'minecraft:lapis_lazuli', 'minecraft:lapis_lazuli', 'minecraft:lapis_lazuli', 'minecraft:lapis_lazuli',
    'minecraft:obsidian', 'minecraft:obsidian',
  ]).id('cube:crafting/corrupted_essence')
  event.custom({
    type: 'oritech:centrifuge_fluid',
    fluidInput: { fluid: 'justdirethings:polymorphic_fluid_source', amount: 250 },
    ingredients: [{ item: 'minecraft:lapis_lazuli' }],
    results: [{ id: 'soulshards:corrupted_essence', count: 1 }],
    time: 100,
  }).id('soulshards:corrupted_essence')

  // The Assembler has four slots, but matches a recipe's items in any of them, so three is fine
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ tag: 'c:ingots/iron' }, { item: 'soulshards:vile_dust' }, { item: 'soulshards:corrupted_essence' }],
    results: [{ id: 'soulshards:corrupted_ingot', count: 1 }],
    time: 96,
  }).id('cube:assembler/corrupted_ingot')

  event.remove({ id: 'soulshards:vile_dust_from_soul_sand' })
  event.remove({ id: 'soulshards:vile_dust_from_soul_soil' })
  SOULS.forEach(soul => {
    const block = `compress:${soul}/${VILE_DUST_LEVELS[0]}`
    event.shapeless('soulshards:vile_dust', [block, block]).id(`cube:crafting/vile_dust_from_${soul.split('/')[1]}`)
  })
  SOULS.forEach(soul => VILE_DUST_LEVELS.forEach(level => {
    const id = `compress:${soul}/${level}`
    const name = `${soul.split('/')[1]}_${level}`
    const dust = level - 1
    event.custom({
      type: 'oritech:pulverizer',
      ingredients: [{ item: id }],
      results: [{ id: 'soulshards:vile_dust', count: dust }],
      time: 100,
    }).id(`cube:pulverizer/vile_dust_from_${name}`)
    event.custom({
      type: 'oritech:grinder',
      ingredients: [{ item: id }],
      results: [{ id: 'soulshards:vile_dust', count: 2 * dust }],
      time: 40,
    }).id(`cube:grinder/vile_dust_from_${name}`)
  }))

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { item: 'minecraft:obsidian' }, { item: 'minecraft:quartz_block' }, { item: 'minecraft:glowstone' }, { tag: 'c:gems/diamond' },
    ],
    results: [{ id: 'soulshards:soul_shard', count: 1 }],
    time: 96,
  }).id('cube:assembler/soul_shard')

  event.shaped('cube_tweaks:soul_infuser', ['CSC', 'MGM', 'CSC'], {
    C: 'soulshards:corrupted_ingot',
    S: 'compress:minecraft/soul_sand/1',
    M: 'oritech:motor',
    G: 'soulshards:soul_cage',
  }).id('cube:crafting/soul_infuser')

  SOUL_STEALER_INGOTS.forEach((ingots, below) => {
    event.shapeless(soulStealerBook(below + 1), [soulStealerBook(below), `${ingots}x soulshards:corrupted_ingot`])
      .id(`cube:crafting/soul_stealer_${below + 1}`)
  })
})
