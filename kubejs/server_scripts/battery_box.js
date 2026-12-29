// The Battery Box is copper and tin around a repeater. Tin only comes from pulverizing raw gold, as the
// Battery's zinc does from raw copper. It isn't bronze, so it doesn't need a Foundry. By hand it takes two whole tin
// blocks, and Oritech's Assembler makes one from two ingots, about a ninth as much.

ServerEvents.recipes(event => {
  event.remove({ id: 'batterybox:battery_box' })
  event.shaped('batterybox:battery_box', ['ccc', 'trt', 'ccc'], {
    t: '#c:storage_blocks/tin',
    c: '#c:ingots/copper',
    r: 'minecraft:repeater',
  }).id('batterybox:battery_box')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { tag: 'c:ingots/tin' },
      { tag: 'c:ingots/tin' },
      { tag: 'c:ingots/copper' },
      { item: 'minecraft:repeater' },
    ],
    results: [{ id: 'batterybox:battery_box', count: 1 }],
    time: 96,
  }).id('cube:assembler/battery_box')
})
