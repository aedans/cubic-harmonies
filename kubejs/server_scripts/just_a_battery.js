// The Battery takes materials from Just Dire Things, Oritech and Railcraft: Ferricore from
// goo, and nickel and zinc, a nickel-zinc cell. Nickel is Oritech's ore, mined early, and
// zinc only comes from Oritech's raw copper processing. Oritech's Assembler makes one from a
// Ferricore, a nickel, a zinc and a redstone dust, saving a nickel, the copper and most of
// the redstone.

ServerEvents.recipes(event => {
  event.remove({ id: 'justabattery:battery' })
  event.shaped('justabattery:battery', [' f ', 'ere', 'czc'], {
    f: 'justdirethings:ferricore_ingot',
    e: '#c:ingots/nickel',
    r: '#c:storage_blocks/redstone',
    c: '#c:ingots/copper',
    z: '#c:ingots/zinc',
  }).id('justabattery:battery')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { item: 'justdirethings:ferricore_ingot' },
      { tag: 'c:ingots/nickel' },
      { tag: 'c:ingots/zinc' },
      { tag: 'c:dusts/redstone' },
    ],
    results: [{ id: 'justabattery:battery', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/battery')
})
