// Lets the Philosopher's Stone clear oil with only air behind it (data/cube/pe_world_transmutations/oil.json). Minecraft
// looks straight through fluids, so clicking an oil spring's column from the side counted as clicking nothing, and the
// stone was only used when there was a solid block within reach behind the oil.

const $UseOnContext = Java.loadClass('net.minecraft.world.item.context.UseOnContext')

const OIL = 'oritech:still_oil_block'

ItemEvents.rightClicked('projecte:philosophers_stone', event => {
  const { player, level, item, hand } = event
  if (!player.isSecondaryUseActive()) return
  const stone = item.item
  // Where the stone itself looks while sneaking: the nearest block or fluid source
  const hit = stone.getHitBlock(level, player, true)
  if (level.getBlock(hit.getBlockPos()).id != OIL) return
  stone.onItemUseFirst(item, new $UseOnContext(player, hand, hit))
})
