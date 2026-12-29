// Oritech's Efficiency Addon is the reason to automate crops. It's made of Biosteel, which only the
// Foundry makes, from iron and the Raw Biopolymer that Oritech's Centrifuge makes from wheat or biomass,
// and carbon fibre, from coal. Every machine wants a few, since each saves FE on every craft, so more of
// them means more crops. By hand it takes four times the Assembler's Biosteel. The Speed Addon takes
// blaze powder (speed_addon.js), so the two don't share a farm.

const EFFICIENCY_ADDON = 'oritech:machine_efficiency_addon'
const EFFICIENCY_ADDON_RECIPE = 'oritech:crafting/addon/eff'
const EFFICIENCY_ADDON_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  event.remove({ id: EFFICIENCY_ADDON_RECIPE })
  event.shaped(EFFICIENCY_ADDON, ['BCB', 'CPC', 'BCB'], {
    B: 'oritech:biosteel_block',
    C: '#c:carbon_fibre',
    P: '#oritech:plating',
  }).id(EFFICIENCY_ADDON_RECIPE)
  event.custom({
    type: 'oritech:assembler',
    ingredients: [{ item: 'oritech:biosteel_block' }, { tag: 'c:carbon_fibre' }, { tag: 'oritech:plating' }],
    results: [{ id: EFFICIENCY_ADDON, count: 1 }],
    time: EFFICIENCY_ADDON_ASSEMBLER_TICKS,
  }).id('cube:assembler/machine_efficiency_addon')
})
