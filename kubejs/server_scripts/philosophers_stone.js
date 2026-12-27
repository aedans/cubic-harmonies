// The Philosopher's Stone is made from ProjectE's own Covalence Dusts and redstone around a diamond, in
// the Repair Talisman's layout, so neither it nor the first Energy Condenser needs the Nether's
// glowstone. Like the talisman, it has a mirrored recipe. An emerald works in place of the diamond,
// for it and for High Covalence Dust (data/cube/recipe), so a village can stand in for the first
// diamond.

const PHILOSOPHERS_STONE_RECIPES = [
  { id: 'projecte:philosophers_stone', pattern: ['LMH', 'RDR', 'HML'] },
  { id: 'projecte:philosophers_stone_alt', pattern: ['HML', 'RDR', 'LMH'] },
]

const PHILOSOPHERS_STONE_GEMS = { '': '#c:gems/diamond', _from_emerald: '#c:gems/emerald' }

ServerEvents.recipes(event => {
  PHILOSOPHERS_STONE_RECIPES.forEach(recipe => {
    event.remove({ id: recipe.id })
    Object.keys(PHILOSOPHERS_STONE_GEMS).forEach(suffix => {
      event.shaped('projecte:philosophers_stone', recipe.pattern, {
        L: 'projecte:low_covalence_dust',
        M: 'projecte:medium_covalence_dust',
        H: 'projecte:high_covalence_dust',
        R: '#c:dusts/redstone',
        D: PHILOSOPHERS_STONE_GEMS[suffix],
      }).id(recipe.id + suffix)
    })
  })
})
