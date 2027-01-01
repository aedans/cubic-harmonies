// The Battery is a nickel-zinc cell, so more batteries means more of those two. Nickel is Oritech's
// ore, and zinc only comes from pulverizing raw copper. By hand it takes a whole zinc block, and
// Oritech's Assembler makes one from one of each, about an eighth as much, so a factory running on batteries needs
// the Assembler. It's quick there, since at the usual 96 ticks the Assembler's FE was most of a battery, about 12 times what one
// holds. Its EMC is the hand price, so condensing batteries costs more too.

ServerEvents.recipes(event => {
  event.remove({ id: 'justabattery:battery' })
  event.shaped('justabattery:battery', ['nnn', 'nzn', ' n '], {
    n: '#c:ingots/nickel',
    z: '#c:storage_blocks/zinc',
  }).id('justabattery:battery')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { tag: 'c:ingots/nickel' },
      { tag: 'c:ingots/zinc' },
    ],
    results: [{ id: 'justabattery:battery', count: 1 }],
    time: 24,
  }).id('cube:assembler/battery')
})
