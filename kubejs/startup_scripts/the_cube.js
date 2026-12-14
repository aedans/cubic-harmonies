// The Cube: the pack's only source of FE. It makes a constant FE_PER_TICK and pushes it
// out of every side into whatever accepts FE. Pipes can also pull it. Generation itself
// happens in server_scripts/the_cube.js, which reads the rate from global.theCube.

const FE_PER_TICK = 50

global.theCube = { id: 'kubejs:the_cube', fePerTick: FE_PER_TICK }

StartupEvents.registry('block', event => {
  event.create('the_cube')
    .displayName('The Cube')
    .soundType('amethyst')
    .mapColor('color_cyan')
    .hardness(5)
    .resistance(1200)
    .lightLevel(1)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .blockEntity(entity => {
      entity.serverTicking()
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], FE_PER_TICK, 0, FE_PER_TICK, FE_PER_TICK)
    })
})
