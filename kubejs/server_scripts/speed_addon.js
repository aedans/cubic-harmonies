// Oritech's Speed Addon is the first reason to build a blaze farm, before Tier 3 Goo (goo.js) and the Elite Table need one. Every
// machine wants a few, so more of them means more blaze powder, as Efficiency Addons mean more crops
// (efficiency_addon.js). By hand it takes four times the Assembler's blaze powder.

const SPEED_ADDON = 'oritech:machine_speed_addon'
const SPEED_ADDON_RECIPE = 'oritech:crafting/addon/speed'
// 81 blaze powder, so a few addons take longer to condense than their farm does to build
const SPEED_ADDON_BLAZE = 'compress:kubejs/blaze_powder_block/1'
const SPEED_ADDON_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  event.remove({ id: SPEED_ADDON_RECIPE })
  event.shaped(SPEED_ADDON, ['BBB', 'BCB', 'BBB'], {
    B: SPEED_ADDON_BLAZE,
    C: 'oritech:magnetic_coil',
  }).id(SPEED_ADDON_RECIPE)
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ item: SPEED_ADDON_BLAZE }, { item: SPEED_ADDON_BLAZE }, { item: 'oritech:magnetic_coil' }],
    results: [{ id: SPEED_ADDON, count: 1 }],
    time: SPEED_ADDON_ASSEMBLER_TICKS,
  }).id('cube:assembler/machine_speed_addon')
})
