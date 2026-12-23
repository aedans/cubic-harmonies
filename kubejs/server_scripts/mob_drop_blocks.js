// Nine of each mob drop to its block and back (startup_scripts/mob_drop_blocks.js)

ServerEvents.recipes(event => {
  global.mobDropBlocks.forEach(entry => {
    const block = `kubejs:${entry.block}`
    event.shaped(block, ['###', '###', '###'], { '#': entry.drop }).id(`ultracube:storage/${entry.block}`)
    event.shapeless(Item.of(entry.drop, 9), [block]).id(`ultracube:storage/${entry.block}_to_items`)
  })
})
