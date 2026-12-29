// Iron Ladders' tiers past copper take one of Just Dire Things' goo materials in the middle of eight
// ladders, in place of the metal: Ferricore for iron, Blazegold for gold, Celestigem for diamond and
// Eclipse Alloy for netherite. The alloys that furnaces and storage take would cost too much for a
// shaft down to bedrock. Copper keeps plain copper. Netherite makes eight like the rest, since the
// mod's 32 is over the pack's stack limit. The mod's other ladders are removed
// (startup_scripts/no_duplicates.js), and the speeds are in config/ironladders-common.toml.

// The material each ladder takes
const LADDER_MATERIALS = {
  'ironladders:iron_ladder': 'justdirethings:ferricore_ingot',
  'ironladders:golden_ladder': 'justdirethings:blazegold_ingot',
  'ironladders:diamond_ladder': 'justdirethings:celestigem',
  'ironladders:netherite_ladder': 'justdirethings:eclipsealloy_ingot',
}

const LADDERS_PER_CRAFT = 8

ServerEvents.recipes(event => {
  Object.keys(LADDER_MATERIALS).forEach(id => {
    event.remove({ id: id })
    event.shaped(Item.of(id, LADDERS_PER_CRAFT), ['LLL', 'LML', 'LLL'], {
      L: 'minecraft:ladder',
      M: LADDER_MATERIALS[id],
    }).id(id)
  })

  // A second netherite recipe takes scrap and gold
  event.remove({ id: 'ironladders:netherite_ladder_another_variant' })
})
