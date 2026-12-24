// Nine of each item to its block and back (startup_scripts/storage_blocks.js)

ServerEvents.recipes(event => {
  global.storageBlocks.forEach(entry => {
    const block = `kubejs:${entry.block}`
    event.shaped(block, ['###', '###', '###'], { '#': entry.item }).id(`ultracube:storage/${entry.block}`)
    event.shapeless(Item.of(entry.item, 9), [block]).id(`ultracube:storage/${entry.block}_to_items`)
  })
})
