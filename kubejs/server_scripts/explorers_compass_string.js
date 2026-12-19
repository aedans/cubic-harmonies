// Explorer's Compass takes string where it took cobweb, which has no crafting recipe.

ServerEvents.recipes(event => {
  event.replaceInput({ id: 'explorerscompass:explorers_compass' }, 'minecraft:cobweb', 'minecraft:string')
})
