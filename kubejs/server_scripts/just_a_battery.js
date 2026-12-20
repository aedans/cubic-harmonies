// The Battery takes materials from Just Dire Things, Oritech and Railcraft: Ferricore from goo,
// Electrum from a Foundry next to The Cube, and zinc, which only comes from Oritech's iron
// processing.

ServerEvents.recipes(event => {
  event.remove({ id: 'justabattery:battery' })
  event.shaped('justabattery:battery', [' f ', 'ere', 'czc'], {
    f: 'justdirethings:ferricore_ingot',
    e: '#c:ingots/electrum',
    r: '#c:storage_blocks/redstone',
    c: '#c:ingots/copper',
    z: '#c:ingots/zinc',
  }).id('justabattery:battery')
})
