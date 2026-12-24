// Soul Shards' materials are crafted by hand at a poor rate, or made in Oritech's machines at a
// better one. Nothing here needs Blazegold, so a Soul Cage can come before Tier 2 Goo
// (goo.js) and help farm its Blaze Powder. Corrupted Essence, which every other Soul Shards item
// is made from, is crafted from four bone blocks and two obsidian, or spun from one bone block in Just
// Dire Things' Polymorphic Fluid in the Centrifuge, so Soul Shards is made from bones and soul sand. The Assembler makes a Corrupted Ingot from one
// iron, one Vile Dust and one Essence, a quarter of the dust and Essence crafting takes.
// Vile Dust is crafted from two double compressed soul sand or soul soil (Compress), or ground from
// one in the Pulverizer, or twice as much in the Fragmentor, in place of smelting them. Each level
// past double makes one more dust: more soul sand a dust, but fewer machine runs, so less FE.

const SOULS = ['minecraft/soul_sand', 'minecraft/soul_soil']

// The compression levels that grind into Vile Dust. Level n makes n - 1 in the Pulverizer and
// twice that in the Fragmentor.
const VILE_DUST_LEVELS = [2, 3, 4, 5]

ServerEvents.recipes(event => {
  event.remove({ id: 'soulshards:corrupted_essence' })
  event.shapeless('soulshards:corrupted_essence', [
    'minecraft:bone_block', 'minecraft:bone_block', 'minecraft:bone_block', 'minecraft:bone_block',
    'minecraft:obsidian', 'minecraft:obsidian',
  ]).id('ultracube:crafting/corrupted_essence')
  event.custom({
    type: 'oritech:centrifuge_fluid',
    fluidInput: { fluid: 'justdirethings:polymorphic_fluid_source', amount: 250 },
    ingredients: [{ item: 'minecraft:bone_block' }],
    results: [{ id: 'soulshards:corrupted_essence', count: 1 }],
    time: 100,
  }).id('soulshards:corrupted_essence')

  // The Assembler has four slots, but matches a recipe's items in any of them, so three is fine
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ tag: 'c:ingots/iron' }, { item: 'soulshards:vile_dust' }, { item: 'soulshards:corrupted_essence' }],
    results: [{ id: 'soulshards:corrupted_ingot', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/corrupted_ingot')

  event.remove({ id: 'soulshards:vile_dust_from_soul_sand' })
  event.remove({ id: 'soulshards:vile_dust_from_soul_soil' })
  SOULS.forEach(soul => {
    const block = `compress:${soul}/${VILE_DUST_LEVELS[0]}`
    event.shapeless('soulshards:vile_dust', [block, block]).id(`ultracube:crafting/vile_dust_from_${soul.split('/')[1]}`)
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
    }).id(`ultracube:pulverizer/vile_dust_from_${name}`)
    event.custom({
      type: 'oritech:grinder',
      ingredients: [{ item: id }],
      results: [{ id: 'soulshards:vile_dust', count: 2 * dust }],
      time: 40,
    }).id(`ultracube:grinder/vile_dust_from_${name}`)
  }))
})
