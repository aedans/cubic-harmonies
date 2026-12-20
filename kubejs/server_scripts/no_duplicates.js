// Removes every recipe that makes one of global.duplicates.

ServerEvents.recipes(event => {
  // KubeJS can't read the output of some modded recipe types, like Sophisticated's tier
  // upgrades, so the recipe named after each item goes too
  global.duplicates.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })

  // Sophisticated Storage converts its Pickup upgrades into the Backpacks' ones, which stay
  event.remove({ id: 'sophisticatedstorage:backpack_pickup_upgrade_from_storage_pickup_upgrade' })
  event.remove({ id: 'sophisticatedstorage:backpack_advanced_pickup_upgrade_from_storage_advanced_pickup_upgrade' })

  // Gem Leggings are made from a Black Hole Band and the Watch of Flowing Time. They take
  // a second Black Hole Band instead, like Gem Boots take two Swiftwolf's Rending Gales.
  // The Watch adds no powers to them.
  event.replaceInput(
    { output: 'projecte:gem_leggings' },
    'projecte:watch_of_flowing_time',
    'projecte:black_hole_band',
  )

  // The Tier 2 Block Placer and Breaker are made from the Tier 1s. They take the dispenser
  // and observer the Tier 1s were built around instead.
  event.replaceInput(
    { output: 'justdirethings:blockplacert2' },
    'justdirethings:blockplacert1',
    'minecraft:dispenser',
  )
  event.replaceInput(
    { output: 'justdirethings:blockbreakert2' },
    'justdirethings:blockbreakert1',
    'minecraft:observer',
  )

  // The Advanced Clicker, Fluid Placer and Swapper are made from their Simple versions too.
  // They take the dispenser, dropper and observer those were built around, a dispenser in
  // place of the removed dropper.
  event.replaceInput({ output: 'justdirethings:clickert2' }, 'justdirethings:clickert1', 'minecraft:dispenser')
  event.replaceInput({ output: 'justdirethings:fluidplacert2' }, 'justdirethings:fluidplacert1', 'minecraft:dispenser')
  event.replaceInput({ output: 'justdirethings:blockswappert2' }, 'justdirethings:blockswappert1', 'minecraft:observer')

  // Oritech's Prometheum Pickaxe and Axe are made from two Destroyers each. They take Tier 2
  // Block Breakers instead.
  event.replaceInput(
    { output: 'oritech:promethium_pickaxe' },
    'oritech:destroyer_block',
    'justdirethings:blockbreakert2',
  )
  event.replaceInput(
    { output: 'oritech:promethium_axe' },
    'oritech:destroyer_block',
    'justdirethings:blockbreakert2',
  )

  // Oritech's Small Tank and Fluid Addon are made with its Fluid Pipe. They take any of
  // Classic Pipes' fluid pipes instead.
  event.replaceInput({ output: 'oritech:small_tank_block' }, 'oritech:fluid_pipe', '#classicpipes:pipes/fluid')
  event.replaceInput({ output: 'oritech:machine_fluid_addon' }, 'oritech:fluid_pipe', '#classicpipes:pipes/fluid')

  // The Exo Jetpack and Boosted Exo Elytra are made from an Exo Chestplate. They take the
  // Advanced Battery the chestplate is built around instead, until the flight TODO decides
  // whether they stay.
  event.replaceInput({ output: 'oritech:exo_jetpack' }, 'oritech:exo_chestplate', 'oritech:advanced_battery')
  event.replaceInput({ output: 'oritech:jetpack_exo_elytra' }, 'oritech:exo_chestplate', 'oritech:advanced_battery')

  // Oritech's Assembler and Classic Pipes' Recipe Pipe are made with a Crafter. They take
  // Extended Crafting's Basic Auto Crafting Table, which replaces it.
  event.replaceInput({ output: 'oritech:assembler_block' }, 'minecraft:crafter', 'extendedcrafting:basic_auto_table')
  event.replaceInput({ output: 'classicpipes:recipe_pipe' }, 'minecraft:crafter', 'extendedcrafting:basic_auto_table')

  // Recipes made with a hopper take any of Classic Pipes' item pipes instead, or a fluid
  // pipe for Modular Machinery's fluid hatches. Recipes made with a dropper take a
  // dispenser.
  const FLUID_HATCHES = ['fluidinputhatch_tiny', 'fluidinputhatch_small', 'fluidoutputhatch_tiny', 'fluidoutputhatch_small']
  FLUID_HATCHES.forEach(hatch => {
    event.replaceInput({ output: `modular_machinery_reborn:${hatch}` }, 'minecraft:hopper', '#classicpipes:pipes/fluid')
  })
  event.replaceInput({}, 'minecraft:hopper', '#classicpipes:pipes/item')
  event.replaceInput({}, 'minecraft:dropper', 'minecraft:dispenser')
})
