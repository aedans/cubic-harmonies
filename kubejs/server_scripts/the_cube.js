// Fills The Cube's buffer every tick. Its energy attachment pushes the buffer out to
// neighbours on its own, so an unconnected Cube just stays full. A Time Wand runs extra
// ticks, so the ticks in each game tick are counted and those past
// global.theCube.maxTicksPerGameTick make nothing.

// KubeJS hides the level's game time, so game ticks are counted here instead.
let gameTick = 0

ServerEvents.tick(() => {
  gameTick++
})

BlockEvents.blockEntityTick(global.theCube.id, event => {
  const entity = event.block.entity
  const data = entity.persistentData
  const ticks = data.getInt('gameTick') == gameTick ? data.getInt('ticks') : 0
  if (ticks >= global.theCube.maxTicksPerGameTick) return
  data.putInt('gameTick', gameTick)
  data.putInt('ticks', ticks + 1)
  entity.attachments.get('energy').addEnergy(global.theCube.fePerTick, false)
})
