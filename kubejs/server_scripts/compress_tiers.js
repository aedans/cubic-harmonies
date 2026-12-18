// Gates Compress's levels by crafting tier. Level 1 compresses and decompresses in a crafting
// table. Levels 2 to 5 take Extended Crafting's Basic, Advanced, Elite and Ultimate Tables or
// their Auto Tables, both ways, since a table recipe only matches in a table of its own tier.
// The Ultimate Table also fills its 9x9 grid with 81 level-4 blocks to make one at level 6.
// Nothing turns that back into 81 in a table, past a stack of 9, so levels 6 to 8 only
// decompress in the Large Decompressor, and 7 and 8 only come from the Large Compressor
// (compress_machines.js). Both are made in the Ultimate Table, so they never skip a tier.
//
// Nether Cubed frames the portal from nether k to nether k + 1 with level-k compressed obsidian,
// so nether 2 opens with a crafting table, nethers 3 to 6 with each table in turn, nether 7 with
// the Ultimate Table's 81, and nethers 8 and 9 with the Large Compressor.
//
// Sophisticated's compacting and compression upgrades only follow crafting table recipes, so
// they stop at level 1.

// The table tier that crafts each level, to and from the level below it
const TABLE_TIER_BY_LEVEL = { 2: 1, 3: 2, 4: 3, 5: 4 }
const COMPRESS_MAX_LEVEL = 8
// The level the Ultimate Table makes from 81 blocks two levels below
const ULTIMATE_TWO_LEVEL = 6
const ULTIMATE_TIER = 4

// Every source with compressed versions, as "namespace:path"
const tieredSources = () => {
  const sources = {}
  Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM.keySet().forEach(id => {
    if (String(id.getNamespace()) !== 'compress') return
    const match = String(id.getPath()).match(/^([^/]+)\/(.+)\/(\d+)$/)
    if (match != null) sources[`${match[1]}:${match[2]}`] = true
  })
  return Object.keys(sources).sort()
}

const tieredItemAt = (source, level) => level === 0 ? source : `compress:${source.replace(':', '/')}/${level}`

ServerEvents.recipes(event => {
  // Compress's own recipes work for every source, one per level and direction
  for (let level = 2; level <= COMPRESS_MAX_LEVEL; level++) {
    event.remove({ id: `compress:compress/${level}` })
    event.remove({ id: `compress:decompress/${level}` })
  }

  const sources = tieredSources()
  Object.keys(TABLE_TIER_BY_LEVEL).forEach(key => {
    const level = Number(key)
    const tier = TABLE_TIER_BY_LEVEL[key]
    sources.forEach(source => {
      const below = tieredItemAt(source, level - 1)
      const above = tieredItemAt(source, level)
      const name = `${source.replace(':', '/')}/${level}`
      event.custom({
        type: 'extendedcrafting:shaped_table',
        tier: tier,
        pattern: ['###', '###', '###'],
        key: { '#': { item: below } },
        result: { id: above },
      }).id(`kubejs:compress_tiers/compress/${name}`)
      event.custom({
        type: 'extendedcrafting:shapeless_table',
        tier: tier,
        ingredients: [{ item: above }],
        result: { id: below, count: 9 },
      }).id(`kubejs:compress_tiers/decompress/${name}`)
    })
  })
  sources.forEach(source => {
    const rows = []
    for (let row = 0; row < 9; row++) rows.push('#########')
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: ULTIMATE_TIER,
      pattern: rows,
      key: { '#': { item: tieredItemAt(source, ULTIMATE_TWO_LEVEL - 2) } },
      result: { id: tieredItemAt(source, ULTIMATE_TWO_LEVEL) },
    }).id(`kubejs:compress_tiers/compress/${source.replace(':', '/')}/${ULTIMATE_TWO_LEVEL}`)
  })
  console.info(`[compress tiers] ${sources.length} sources`)
})
