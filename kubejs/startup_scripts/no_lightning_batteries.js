// Stops lightning from charging Just A Battery batteries, which it has no config for.
// Its handler for EntityStruckByLightningEvent skips cancelled events, so this cancels
// the event first for an entity carrying a battery, then applies the strike itself so
// burning, damage and mob conversion still happen.

const BATTERY = 'justabattery:battery'

const isBattery = stack => String(stack.id) == BATTERY

const carriesBattery = entity => {
  if (entity.isPlayer()) return entity.getInventory().hasAnyMatching(isBattery)
  if (entity.type == 'minecraft:item') return isBattery(entity.getItem())
  return false
}

NativeEvents.onEvent('high', 'net.neoforged.neoforge.event.entity.EntityStruckByLightningEvent', event => {
  const entity = event.getEntity()
  if (!carriesBattery(entity)) return
  event.setCanceled(true)
  entity.thunderHit(entity.level(), event.getLightning())
})
