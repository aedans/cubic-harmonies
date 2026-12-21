// Creative flight comes from Just Dire Things' Eclipse Alloy Chestplate (10 FE a tick) or
// ProjectE's Red Matter tier: Swiftwolf's Rending Gale (5 EMC a tick) and the Ring of Arcana.
// The Gale takes Red Matter in place of Dark Matter, since Dark Matter comes early (matter.js).
// Oritech's Flight augment goes, and its Gravity augment, which needed Flight, needs what
// Flight needed instead: Better Armor and Portal.

ServerEvents.recipes(event => {
  event.replaceInput({ output: 'projecte:swiftwolf_rending_gale' }, 'projecte:dark_matter', 'projecte:red_matter')

  event.remove({ id: 'oritech:augment/flight' })
  event.remove({ id: 'oritech:augment/gravity' })
  event.custom({
    type: 'oritech:augment_data',
    applyCost: [{ count: 4, ingredient: { item: 'oritech:magnetic_coil' } }],
    effect: { amount: -0.5, attributeOperationType: 1, entityAttributeId: 'minecraft:generic.gravity' },
    requiredStation: 'oritech:arcane_augment_station',
    requirements: ['oritech:augment/betterarmor', 'oritech:augment/portal'],
    researchCost: [
      { count: 64, ingredient: { item: 'oritech:magnetic_coil' } },
      { count: 48, ingredient: { item: 'oritech:fluxite' } },
      { count: 8, ingredient: { item: 'minecraft:phantom_membrane' } },
    ],
    rfCost: 300000000,
    time: 2200,
    toggleable: true,
    uiX: 180,
    uiY: 10,
  }).id('oritech:augment/gravity')
})
