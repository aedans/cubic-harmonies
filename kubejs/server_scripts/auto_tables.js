// Extended Crafting's Auto Tables and Auto Crafters take Ender Components in place of
// Crystaltine Components, so automating a table doesn't wait on crystaltine. Oritech's
// Assembler makes one from its table or crafter and one each of Black Iron, a Redstone
// Component and an Ender Component, saving three Black Iron and a component of each.

// Each auto crafter, and the table or crafter it's built around
const AUTO_CRAFTERS = {
  basic_auto_table: 'basic_table',
  advanced_auto_table: 'advanced_table',
  elite_auto_table: 'elite_table',
  ultimate_auto_table: 'ultimate_table',
  auto_ender_crafter: 'ender_crafter',
  auto_flux_crafter: 'flux_crafter',
}

ServerEvents.recipes(event => {
  Object.keys(AUTO_CRAFTERS).forEach(id => {
    event.replaceInput({ id: `extendedcrafting:${id}` }, 'extendedcrafting:crystaltine_component', 'extendedcrafting:ender_component')

    event.custom({
      type: 'oritech:assembler',
      ingredients: [
        { item: `extendedcrafting:${AUTO_CRAFTERS[id]}` },
        { item: 'extendedcrafting:black_iron_ingot' },
        { item: 'extendedcrafting:redstone_component' },
        { item: 'extendedcrafting:ender_component' },
      ],
      results: [{ id: `extendedcrafting:${id}`, count: 1 }],
      time: 96,
    }).id(`ultracube:assembler/${id}`)
  })
})
