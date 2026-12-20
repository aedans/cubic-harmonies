// The Battery takes materials from Just Dire Things, Oritech and Railcraft: Ferricore from goo,
// Electrum, and zinc, which only comes from Oritech's iron processing. Oritech's Assembler
// makes one from a Ferricore, an Electrum, a zinc and a redstone dust, saving an Electrum,
// the copper and most of the redstone.

ServerEvents.recipes(event => {
  event.remove({ id: 'justabattery:battery' })
  event.shaped('justabattery:battery', [' f ', 'ere', 'czc'], {
    f: 'justdirethings:ferricore_ingot',
    e: '#c:ingots/electrum',
    r: '#c:storage_blocks/redstone',
    c: '#c:ingots/copper',
    z: '#c:ingots/zinc',
  }).id('justabattery:battery')

  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { item: 'justdirethings:ferricore_ingot' },
      { tag: 'c:ingots/electrum' },
      { tag: 'c:ingots/zinc' },
      { tag: 'c:dusts/redstone' },
    ],
    results: [{ id: 'justabattery:battery', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/battery')
})
