// Removes every recipe that makes one of global.extendedCraftingUnused, and the Ender and
// Flux Crafters' recipes, whose machines are gone.

ServerEvents.recipes(event => {
  global.extendedCraftingUnused.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
  event.remove({ type: 'extendedcrafting:shaped_ender_crafter' })
  event.remove({ type: 'extendedcrafting:shapeless_ender_crafter' })
  event.remove({ type: 'extendedcrafting:shaped_flux_crafter' })
  event.remove({ type: 'extendedcrafting:shapeless_flux_crafter' })
  event.remove({ type: 'extendedcrafting:combination' })
  event.remove({ type: 'extendedcrafting:compressor' })
})
