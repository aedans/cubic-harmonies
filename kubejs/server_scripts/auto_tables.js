// Extended Crafting's Basic Table and its Auto Table are the pack's use for wood, since players keep
// building them to autocraft. Both take Railcraft's Wooden Ties, slabs soaked in the creosote a Coke
// Oven makes from logs, so one tree farm makes both halves of a tie. The Auto Table adds redstone.
//
// Extended Crafting's other Auto Tables and Auto Crafters take Ender Components in place of
// Crystaltine Components, so automating a table doesn't wait on crystaltine. Oritech's
// Assembler makes one from its table or crafter and one each of Black Iron, a Redstone
// Component and an Ender Component, saving three Black Iron and a component of each.

// Each auto crafter, and the table or crafter it's built around
const AUTO_CRAFTERS = {
  advanced_auto_table: 'advanced_table',
  elite_auto_table: 'elite_table',
  ultimate_auto_table: 'ultimate_table',
  auto_ender_crafter: 'ender_crafter',
  auto_flux_crafter: 'flux_crafter',
}

const WOODEN_TIE_BLOCK = 'kubejs:wooden_tie_block'

ServerEvents.recipes(event => {
  event.remove({ id: 'extendedcrafting:basic_table' })
  event.shaped('extendedcrafting:basic_table', ['TTT', 'TCT', 'TIT'], {
    T: 'railcraft:wooden_tie',
    C: 'minecraft:crafting_table',
    I: '#c:storage_blocks/iron',
  }).id('extendedcrafting:basic_table')

  event.remove({ id: 'extendedcrafting:basic_auto_table' })
  event.shaped('extendedcrafting:basic_auto_table', ['TRT', 'RBR', 'TRT'], {
    T: WOODEN_TIE_BLOCK,
    R: '#c:storage_blocks/redstone',
    B: 'extendedcrafting:basic_table',
  }).id('extendedcrafting:basic_auto_table')
  event.custom({
    type: 'oritech:assembler',
    ingredients: [
      { item: 'extendedcrafting:basic_table' },
      { item: WOODEN_TIE_BLOCK },
      { tag: 'c:storage_blocks/redstone' },
    ],
    results: [{ id: 'extendedcrafting:basic_auto_table', count: 1 }],
    time: 96,
  }).id('ultracube:assembler/basic_auto_table')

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
