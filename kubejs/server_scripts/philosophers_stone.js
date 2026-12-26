// The Philosopher's Stone is made from ProjectE's own Covalence Dusts and redstone around a diamond, in
// the Repair Talisman's layout, so neither it nor the first Energy Condenser needs the Nether's
// glowstone. Like the talisman, it has a mirrored recipe.

const PHILOSOPHERS_STONE_RECIPES = [
  { id: 'projecte:philosophers_stone', pattern: ['LMH', 'RDR', 'HML'] },
  { id: 'projecte:philosophers_stone_alt', pattern: ['HML', 'RDR', 'LMH'] },
]

ServerEvents.recipes(event => {
  PHILOSOPHERS_STONE_RECIPES.forEach(recipe => {
    event.remove({ id: recipe.id })
    event.shaped('projecte:philosophers_stone', recipe.pattern, {
      L: 'projecte:low_covalence_dust',
      M: 'projecte:medium_covalence_dust',
      H: 'projecte:high_covalence_dust',
      R: '#c:dusts/redstone',
      D: '#c:gems/diamond',
    }).id(recipe.id)
  })
})
