// ProjectE's Dark and Red Matter are gated by Compress's levels instead of ProjectE's fuels. Dark
// Matter is made from diamonds and compressed coal blocks, which a crafting table makes, in place
// of eight Aeternalis Fuel around a diamond block. Red Matter is made from Dark Matter and double
// compressed Alchemical Coal Blocks, which take Extended Crafting's Basic Table, in place of six
// Aeternalis Fuel and three Dark Matter. Its alternative shape goes too.
//
// Each takes less of its two ingredients the further along the machine: two of each in a
// crafting grid, one of each in Oritech's Foundry (80 ticks, like its alloys), and one of each
// for two in its particle accelerator, which pays for the rest in FE. The accelerator's speeds
// are set so a collision's EMC, FE included, is about what the Foundry's two cost: bringing two
// particles to 480 costs about 58,000 FE, and to 1,800 about 810,000. They're already on the
// pack's scale (accelerator_speeds.js, which runs first, so it leaves them alone).

// Each matter, the recipes it replaces, its two ingredients, and the accelerator speed it needs
const MATTERS = [
  {
    id: 'projecte:dark_matter',
    replaces: ['projecte:dark_matter'],
    a: '#c:gems/diamond',
    b: 'compress:minecraft/coal_block/1',
    speed: 480,
  },
  {
    id: 'projecte:red_matter',
    replaces: ['projecte:red_matter', 'projecte:red_matter_alt'],
    a: 'projecte:dark_matter',
    b: 'compress:projecte/alchemical_coal_block/2',
    speed: 1800,
  },
]

const matterIngredientJson = id => (id.startsWith('#') ? { tag: id.slice(1) } : { item: id })

ServerEvents.recipes(event => {
  MATTERS.forEach(matter => {
    const name = matter.id.split(':')[1]
    const ingredients = [matterIngredientJson(matter.a), matterIngredientJson(matter.b)]
    matter.replaces.forEach(id => event.remove({ id: id }))

    event.shaped(matter.id, ['AB', 'BA'], { A: matter.a, B: matter.b }).id(matter.id)
    event.custom({
      type: 'oritech:foundry',
      ingredients: ingredients,
      results: [{ id: matter.id, count: 1 }],
      time: 80,
    }).id(`ultracube:foundry/${name}`)
    event.custom({
      type: 'oritech:particle_collision',
      ingredients: ingredients,
      results: [{ id: matter.id, count: 2 }],
      time: matter.speed,
    }).id(`ultracube:particle/${name}`)
  })
})
