// Removes every recipe that makes one of global.duplicates.

ServerEvents.recipes(event => {
  global.duplicates.forEach(id => event.remove({ output: id }))

  // Gem Leggings are made from a Black Hole Band and the Watch of Flowing Time. They take
  // a second Black Hole Band instead, like Gem Boots take two Swiftwolf's Rending Gales.
  // The Watch adds no powers to them.
  event.replaceInput(
    { output: 'projecte:gem_leggings' },
    'projecte:watch_of_flowing_time',
    'projecte:black_hole_band',
  )
})
