// Liquid Glowstone, spun from compressed glowstone in Oritech's Centrifuge and chilled into
// Luminessence in its Industrial Chiller (server_scripts/luminessence.js). Thick like lava,
// and as bright as glowstone.

StartupEvents.registry('fluid', event => {
  event.create('liquid_glowstone', 'kubejs:thick')
    .displayName('Liquid Glowstone')
    .tint(0xFFD066)
    .type(type => type.lightLevel(15))
})
