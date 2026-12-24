// The Battery Box is copper and Railcraft's bronze plates around a repeater. The bronze's tin only
// comes from pulverizing raw gold, as the Battery's zinc does from raw copper. Oritech's Assembler
// makes one from one of each, a quarter of the plates and copper.

ServerEvents.recipes(event => {
  event.remove({ id: 'batterybox:battery_box' })
  event.shaped('batterybox:battery_box', ['bcb', 'crc', 'bcb'], {
    b: '#c:plates/bronze',
    c: '#c:ingots/copper',
    r: 'minecraft:repeater',
  }).id('batterybox:battery_box')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { tag: 'c:plates/bronze' },
      { tag: 'c:ingots/copper' },
      { item: 'minecraft:repeater' },
    ],
    results: [{ id: 'batterybox:battery_box', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/battery_box')
})
