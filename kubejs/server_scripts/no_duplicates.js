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

  // Oritech's Jetpack has a second recipe with blaze powder and a redstone block, which goes.
  // The other is built around an Advanced Battery, which takes Electrum (Blazegold), so it
  // takes Just A Battery's Battery instead, and the Jetpack comes before the Nether.
  event.remove({ id: 'oritech:crafting/basicjetpackalt' })
  event.replaceInput({ id: 'oritech:crafting/basicjetpack' }, 'oritech:advanced_battery', 'justabattery:battery')

  // Gem Leggings are made from a Black Hole Band and the Watch of Flowing Time. They take
  // a second Black Hole Band instead, like Gem Boots take two Swiftwolf's Rending Gales.
  // The Watch adds no powers to them.
  event.replaceInput(
    { output: 'projecte:gem_leggings' },
    'projecte:watch_of_flowing_time',
    'projecte:black_hole_band',
  )

  // Just Dire Things' Tier 2 machines were made from their removed Tier 1s, so each takes its
  // Tier 1's recipe instead: Ferricore (Blazegold for the Swapper) and lapis around the
  // block it's built on, with a diamond, Eye of Ender, Ender Pearl or redstone on top. The
  // Clicker takes an Ender Pearl in place of the Eye, without its blaze powder, so it comes
  // before the Nether. The Placer, Clicker and Fluid Placer take a piston in place of the
  // removed dispenser, and the Dropper an observer in place of the removed dropper.
  const JDT_MACHINES = [
    { tier2: 'blockplacert2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:diamond', core: 'minecraft:piston' },
    { tier2: 'blockbreakert2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:diamond', core: 'minecraft:observer' },
    { tier2: 'clickert2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:ender_pearl', core: 'minecraft:piston' },
    { tier2: 'fluidplacert2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:bucket', core: 'minecraft:piston' },
    { tier2: 'blockswappert2', metal: 'justdirethings:blazegold_ingot', top: 'minecraft:ender_eye', core: 'minecraft:observer' },
    { tier2: 'sensort2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:ender_eye', core: 'minecraft:observer' },
    { tier2: 'droppert2', metal: 'justdirethings:ferricore_ingot', top: 'minecraft:redstone', core: 'minecraft:observer' },
  ]
  JDT_MACHINES.forEach(machine => {
    const id = `justdirethings:${machine.tier2}`
    event.remove({ id: id })
    event.shaped(id, ['fdf', 'lol', 'frf'], {
      f: machine.metal,
      d: machine.top,
      l: 'minecraft:lapis_lazuli',
      o: machine.core,
      r: 'minecraft:redstone',
    }).id(id)
  })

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
  // Advanced Battery the chestplate is built around instead.
  event.replaceInput({ output: 'oritech:exo_jetpack' }, 'oritech:exo_chestplate', 'oritech:advanced_battery')
  event.replaceInput({ output: 'oritech:jetpack_exo_elytra' }, 'oritech:exo_chestplate', 'oritech:advanced_battery')

  // Recipes made with a hopper take any of Classic Pipes' item pipes instead, or a fluid
  // pipe for Modular Machinery's fluid hatches. Recipes made with a dropper or dispenser
  // take Just Dire Things' Tier 2 Dropper.
  const FLUID_HATCHES = ['fluidinputhatch_tiny', 'fluidinputhatch_small', 'fluidoutputhatch_tiny', 'fluidoutputhatch_small']
  FLUID_HATCHES.forEach(hatch => {
    event.replaceInput({ output: `modular_machinery_reborn:${hatch}` }, 'minecraft:hopper', '#classicpipes:pipes/fluid')
  })
  event.replaceInput({}, 'minecraft:hopper', '#classicpipes:pipes/item')
  event.replaceInput({}, 'minecraft:dropper', 'justdirethings:droppert2')
  event.replaceInput({}, 'minecraft:dispenser', 'justdirethings:droppert2')

  // Recipes made with a vanilla chest or barrel take Sophisticated Storage's instead. Its
  // conversions from the vanilla ones go first, or they'd turn a chest into itself.
  event.remove({ id: /^sophisticatedstorage:.*_from_vanilla_(chest|barrel)$/ })
  event.replaceInput({}, 'minecraft:chest', 'sophisticatedstorage:chest')
  event.replaceInput({}, 'minecraft:barrel', 'sophisticatedstorage:barrel')

  // Sophisticated Storage's chest takes the vanilla chest's ring of planks, without the lever in
  // the middle. Its recipes have their own types, so this rewrites their JSON and adds it back
  // under the same id.
  const leverless = []
  event.forEachRecipe({ mod: 'sophisticatedstorage', output: 'sophisticatedstorage:chest' }, recipe => {
    const json = JSON.parse(String(recipe.json.toString()))
    if (!json.key || !json.pattern) return
    const symbols = Object.keys(json.key)
    const lever = symbols.find(symbol => json.key[symbol].item == 'minecraft:lever')
    if (lever == null) return
    delete json.key[lever]
    json.pattern = json.pattern.map(row => row.split(lever).join(' '))
    leverless.push({ id: String(recipe.getId()), json: json })
  })
  leverless.forEach(recipe => {
    event.remove({ id: recipe.id })
    event.custom(recipe.json).id(recipe.id)
  })
})

// Recipes that take any wooden chest or barrel take only Sophisticated Storage's. It leaves its
// chest out of the wooden chests tag.
ServerEvents.tags('item', event => {
  event.remove('c:chests/wooden', ['minecraft:chest', 'minecraft:trapped_chest'])
  event.add('c:chests/wooden', 'sophisticatedstorage:chest')
  event.remove('c:barrels/wooden', 'minecraft:barrel')
})

// Railcraft's chests hold chest minecarts
LootJS.modifiers(event => {
  event.addTableModifier(/.*/).removeLoot('minecraft:chest_minecart')
})
