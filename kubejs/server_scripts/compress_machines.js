// cube-tweaks' Compressor and Decompressor, which move Compress's blocks four levels at once. The Compressor is the only
// way to levels 7 and 8, and the Decompressor the only way down from 6 to 8, since a table can't hand out more than a
// stack of 9. Both are made in the Ultimate Table, after every table tier (compress_tiers.js), around Ultimate Auto
// Crafting Tables, which they replace, in Red Matter and netherite. Pistons push blocks together, sticky pistons pull
// them apart.
//
// Both run at 40 FE/t. A four-level run replaces 820 3x3 crafts (1 + 9 + 81 + 729). A Basic Auto Crafting Table spends
// 245 FE on each compressing craft (200 crafting, 5 per item pulled) and 205 FE on each decompressing one; the higher
// tables cost more, up to 845 FE a craft on the Ultimate. The machines spend (40 / that)² of it, about 37 and 26 times
// less:
//
//                      FE a craft   Four levels
//   Basic Auto Table   245 / 205    200,900 / 168,100 FE
//   Compressor         6.5          5,360 FE, 134 ticks
//   Decompressor       7.8          6,400 FE, 160 ticks

const PRESSES = [
  { id: 'cube_tweaks:compressor', piston: 'minecraft:piston' },
  { id: 'cube_tweaks:decompressor', piston: 'minecraft:sticky_piston' },
]

// A crafting table's pattern three times as big, each cell nine of its item
const scaledThreeTimes = rows => {
  const scaled = []
  rows.forEach(row => {
    const wide = row.split('').map(cell => cell + cell + cell).join('')
    scaled.push(wide, wide, wide)
  })
  return scaled
}

ServerEvents.recipes(event => {
  PRESSES.forEach(press => {
    event.custom({
      type: 'extendedcrafting:shaped_table',
      tier: 4,
      pattern: scaledThreeTimes(['NUN', 'PRP', 'RNR']),
      key: {
        N: { item: 'minecraft:netherite_block' },
        R: { item: 'projecte:red_matter_block' },
        U: { item: 'extendedcrafting:ultimate_auto_table' },
        P: { item: press.piston },
      },
      result: { id: press.id },
    }).id(press.id)
  })
})
