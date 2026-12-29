// Oritech's Speed Addon keeps a blaze farm worth running after Tier 2 Goo (goo.js), the gate it's built for. Every
// machine wants a few, so more of them means more blaze powder, as Efficiency Addons mean more crops
// (efficiency_addon.js). By hand it takes four times the Assembler's blaze powder.

const SPEED_ADDON = 'oritech:machine_speed_addon'
const SPEED_ADDON_RECIPE = 'oritech:crafting/addon/speed'
const SPEED_ADDON_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  event.remove({ id: SPEED_ADDON_RECIPE })
  event.shaped(SPEED_ADDON, ['BBB', 'BCB', 'BBB'], {
    B: 'kubejs:blaze_powder_block',
    C: 'oritech:magnetic_coil',
  }).id(SPEED_ADDON_RECIPE)
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ item: 'kubejs:blaze_powder_block' }, { item: 'kubejs:blaze_powder_block' }, { item: 'oritech:magnetic_coil' }],
    results: [{ id: SPEED_ADDON, count: 1 }],
    time: SPEED_ADDON_ASSEMBLER_TICKS,
  }).id('cube:assembler/machine_speed_addon')
})
