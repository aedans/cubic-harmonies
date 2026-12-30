// Lists every item a player can get that ProjectE has no EMC value for, grouped by mod. It leaves out
// what JEI hides (startup_scripts/unobtainable.js), and what has none on purpose.
// Output goes to logs/kubejs/server.log, prefixed with [missing emc].

const EMCProxy = Java.loadClass('moze_intel.projecte.api.proxy.IEMCProxy').INSTANCE
const hasValue = stack => EMCProxy['hasValue(net.minecraft.world.item.ItemStack)'](stack)
const ItemRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM

// The Cube and its harmonics pay for themselves, so they can't be bought, and a Black Hole has to
// be made. Condensing the End's colors would skip balancing them (end_colors.js). Potions and packages are
// worth what's in them, and these are the empty ones.
const isUnpricedOnPurpose = id => id === global.theCube.id || id === global.cubeHarmonics.noiseId
  || id === global.harmonicCrown.id || id === global.cubeHarmonics.octupoles.resonator.id || /^kubejs:.*_(monopole|dipole|quadrupole|octupole)$/.test(id)
  || /^minecraft:(potion|splash_potion|lingering_potion|tipped_arrow)$/.test(id)
  || id === 'oritech:black_hole_block'
  || /^kubejs:\w+_ender_pearl$/.test(id) || /^minecraft:\w+_shulker_box$/.test(id)
  || /^packagedauto:(package|volume_package)$/.test(id)

// ProjectE registers its values after ServerEvents.loaded fires, so wait for a login.
PlayerEvents.loggedIn(() => {
  const hidden = {}
  global.hiddenItems.concat(global.hiddenCompressed).forEach(id => { hidden[id] = true })
  const missing = ItemRegistry.keySet().toArray()
    .map(key => String(key))
    .filter(id => id !== 'minecraft:air' && !hidden[id] && !id.endsWith('_spawn_egg') && !isUnpricedOnPurpose(id))
    .filter(id => !hasValue(Item.of(id)))
    .sort()

  const byMod = {}
  missing.forEach(id => {
    const [mod] = id.split(':')
    byMod[mod] = (byMod[mod] || []).concat(id)
  })

  console.info(`[missing emc] ${missing.length} of ${ItemRegistry.size()} items have no EMC value`)
  Object.keys(byMod).sort().forEach(mod => {
    console.info(`[missing emc] ${mod} (${byMod[mod].length})`)
    byMod[mod].forEach(id => console.info(`[missing emc]   ${id}`))
  })
})
