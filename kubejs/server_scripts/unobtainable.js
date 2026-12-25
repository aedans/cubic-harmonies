// Closes what's left of global.unobtainable (startup_scripts/unobtainable.js): the Death Protection
// upgrade's recipe, which takes a totem, and chest loot that gives items the pack removes.

ServerEvents.recipes(event => {
  event.remove({ id: 'justdirethings:upgrade_deathprotection' })
})

LootJS.modifiers(event => {
  const looted = [
    'minecraft:hopper_minecart',
    'railcraft:charge_meter',
    'sophisticatedbackpacks:magnet_upgrade',
    'sophisticatedbackpacks:advanced_magnet_upgrade',
  ]
  looted.forEach(id => event.addTableModifier(/.*/).removeLoot(id))
})
