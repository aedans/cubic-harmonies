// Items only mobs drop: the charms creepers and spiders carry, which wear like armor (server_scripts/mob_gear.js), and
// ender pearls in 16 colors, which have to be collected in full sets (server_scripts/end_colors.js).

const CHARMS = [
  {
    id: 'blast_charm', name: 'Blast Charm', durability: 120,
    attribute: 'minecraft:generic.explosion_knockback_resistance', amount: 1,
  },
  {
    id: 'silk_charm', name: 'Silk Charm', durability: 80,
    attribute: 'minecraft:generic.safe_fall_distance', amount: 5,
  },
]

global.colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan',
  'purple', 'blue', 'brown', 'green', 'red', 'black']

const colorName = color => color.split('_').map(word => word[0].toUpperCase() + word.substring(1)).join(' ')

const CurioAttributeModifiers = Java.loadClass('top.theillusivec4.curios.api.CurioAttributeModifiers')
const CurioModifier = Java.loadClass('top.theillusivec4.curios.api.CurioAttributeModifiers$Entry')
const AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const ModifierOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const JavaList = Java.loadClass('java.util.List')

// Built in Java because ItemBuilder.component stores a script object as it is, and Curios then crashes the client
const charmModifiers = charm => new CurioAttributeModifiers(JavaList.of(new CurioModifier(
  charm.attribute,
  new AttributeModifier(`cube:${charm.id}`, charm.amount, ModifierOperation.ADD_VALUE),
  'charm',
)), true)

StartupEvents.registry('item', event => {
  CHARMS.forEach(charm => {
    event.create(charm.id)
      .displayName(charm.name)
      .maxDamage(charm.durability)
      .tag('curios:charm')
      .component('curios:attribute_modifiers', charmModifiers(charm))
  })
  global.colors.forEach(color => {
    event.create(`${color}_ender_pearl`).displayName(`${colorName(color)} Ender Pearl`).tag('cube:colored_ender_pearls')
  })
})

// A cauldron washes a shulker box's color off, which would get past collecting them in sets
StartupEvents.postInit(() => {
  const washing = Java.loadClass('net.minecraft.core.cauldron.CauldronInteraction').WATER.map()
  global.colors.forEach(color => washing.remove(Item.of(`minecraft:${color}_shulker_box`).item))
})
