// Nine of each item to its block and back (startup_scripts/storage_blocks.js), and nether wart blocks back to
// nether wart, which vanilla only packs

ServerEvents.recipes(event => {
  global.storageBlocks.forEach(entry => {
    const block = `kubejs:${entry.block}`
    event.shaped(block, ['###', '###', '###'], { '#': entry.item }).id(`cube:storage/${entry.block}`)
    event.shapeless(Item.of(entry.item, 9), [block]).id(`cube:storage/${entry.block}_to_items`)
  })

  event.shapeless('9x minecraft:nether_wart', ['minecraft:nether_wart_block']).id('cube:storage/nether_wart_block_to_items')
})
