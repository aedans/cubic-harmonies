// Lists every registered item that ProjectE has no EMC value for, grouped by mod.
// Output goes to logs/kubejs/server.log, prefixed with [missing emc].

const EMCProxy = Java.loadClass('moze_intel.projecte.api.proxy.IEMCProxy').INSTANCE
const hasValue = stack => EMCProxy['hasValue(net.minecraft.world.item.ItemStack)'](stack)
const ItemRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM

// ProjectE registers its values after ServerEvents.loaded fires, so wait for a login.
PlayerEvents.loggedIn(() => {
  const missing = ItemRegistry.keySet().toArray()
    .map(key => String(key))
    .filter(id => id !== 'minecraft:air' && !hasValue(Item.of(id)))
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
