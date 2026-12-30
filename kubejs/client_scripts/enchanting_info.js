// NEI pages for what enchantments do that no recipe shows: drops that Fire Aspect burns (server_scripts/fire_aspect.js), and
// levels past an enchantment's usual highest.

const SOUL_LEVELS = [
  'Books craft up to an enchantment\'s usual highest level. Each level takes a block compressed once more than the last.',
  'Past that, Oritech\'s Stabilized Enchanter adds a level at a time for FE and souls. It only raises an enchantment that\'s already at that level. It needs an Arcane Catalyst around it for each level, and 1 to 8 more by enchantment.',
  'An Arcane Catalyst can also add a level, using up a book of the usual highest level and more souls.',
]

RecipeViewerEvents.addInformation('item', event => {
  event.add('oritech:coal_dust', ['Skeletons of every kind can drop coal dust in place of bones when killed with Fire Aspect: 1 kill in 4 for each level.'])
  event.add('oritech:solid_biofuel', ['Zombies, husks, drowned and zombified piglins can drop solid biofuel in place of rotten flesh when killed with Fire Aspect: half the time with Fire Aspect I, and always from II.'])
  event.add('minecraft:glass', ['Husks and parched drop glass in place of sand when killed with Fire Aspect.'])
  event.add('minecraft:dried_kelp', ['Zombie nautiluses drop dried kelp in place of kelp when killed with Fire Aspect.'])
  event.add(['minecraft:cooked_beef', 'minecraft:cooked_porkchop', 'minecraft:cooked_chicken', 'minecraft:cooked_mutton', 'minecraft:cooked_rabbit', 'minecraft:cooked_cod', 'minecraft:cooked_salmon'],
    ['Animals drop their meat cooked when killed with Fire Aspect.'])
  event.add(['minecraft:enchanted_book', 'oritech:enchanter_block', 'oritech:enchantment_catalyst_block'], SOUL_LEVELS)
  event.add('justdirethings:clickert2', [
    'Pays for each mob it hits, so a sword that kills in one saves FE. With a Dark Matter Sword, level III of the right enchantment is enough for most mobs: Smite, Bane of Arthropods, Frostbite, Downpour or Rounding.',
    'Hits on mobs that are dying or were just hit are free.',
  ])
  event.add('justdirethings:blockbreakert2', ['Pays by how long a block takes, so a faster tool or Efficiency saves FE.'])
})
