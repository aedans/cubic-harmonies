// The Battery Box takes materials from Railcraft and Extended Crafting: bronze plates, whose
// tin pairs with the Battery's zinc, and Redstone Ingots around a repeater. Oritech's
// Assembler makes one from a bronze plate, a Redstone Ingot and a repeater, a quarter of the
// plates and ingots.

ServerEvents.recipes(event => {
  event.remove({ id: 'batterybox:battery_box' })
  event.shaped('batterybox:battery_box', ['brb', 'rcr', 'brb'], {
    b: '#c:plates/bronze',
    r: 'extendedcrafting:redstone_ingot',
    c: 'minecraft:repeater',
  }).id('batterybox:battery_box')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { tag: 'c:plates/bronze' },
      { item: 'extendedcrafting:redstone_ingot' },
      { item: 'minecraft:repeater' },
    ],
    results: [{ id: 'batterybox:battery_box', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/battery_box')
})
