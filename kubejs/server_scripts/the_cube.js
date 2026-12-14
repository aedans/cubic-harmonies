// Fills The Cube's buffer every tick. Its energy attachment pushes the buffer out to
// neighbours on its own, so an unconnected Cube just stays full.

BlockEvents.blockEntityTick(global.theCube.id, event => {
  event.block.entity.attachments.get('energy').addEnergy(global.theCube.fePerTick, false)
})
