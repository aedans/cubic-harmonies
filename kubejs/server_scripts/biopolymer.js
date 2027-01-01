// Raw Biopolymer takes a Hay Bale's nine wheat in place of a Packed Wheat's four, so Biosteel keeps a wheat farm running. The
// Centrifuge's FE is still most of it. Biomass and Solid Biofuel keep Oritech's recipes, which take an extra step.

ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:centrifuge/fluid/biopolymer' })
  event.custom({
    type: 'oritech:centrifuge_fluid',
    fluidInput: { fluid: 'minecraft:water', amount: 250 },
    ingredients: [{ tag: 'c:storage_blocks/wheat' }],
    results: [{ id: 'oritech:raw_biopolymer', count: 1 }],
    time: 100,
  }).id('oritech:centrifuge/fluid/biopolymer')
})
