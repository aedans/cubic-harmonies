// The Battery is a nickel-zinc cell, so more batteries means more of those two. Nickel is Oritech's
// ore, and zinc only comes from pulverizing raw copper. Oritech's Assembler makes one from one of
// each, about a quarter of what crafting takes.

ServerEvents.recipes(event => {
  event.remove({ id: 'justabattery:battery' })
  event.shaped('justabattery:battery', [' n ', 'nzn', 'zzz'], {
    n: '#c:ingots/nickel',
    z: '#c:ingots/zinc',
  }).id('justabattery:battery')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { tag: 'c:ingots/nickel' },
      { tag: 'c:ingots/zinc' },
    ],
    results: [{ id: 'justabattery:battery', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/battery')
})
