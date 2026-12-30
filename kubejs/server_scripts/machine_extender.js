// Oritech's Machine Extender makes room for more addons, and most of what Efficiency Addons (efficiency_addon.js) save takes one: a
// machine holds one to three by itself, and it's five that halve its FE. Its own recipe takes a Duratium Ingot, which is Eclipse Alloy
// and Red Matter here, about 980,000 EMC, so nobody would have one before the Ultimate Table. It takes Adamant in its
// place, from Tier 3 Goo and Energite, so addons are something to build on the way to the Elite.

ServerEvents.recipes(event => {
  event.replaceInput({ id: 'oritech:crafting/extender' }, 'oritech:duratium_ingot', 'oritech:adamant_ingot')
})
