// The Cube: the pack's only source of FE. It makes a constant FE_PER_TICK and pushes it
// out of every side into whatever accepts FE. Pipes can also pull it. Generation itself
// happens in server_scripts/the_cube.js, which reads the rate from global.theCube.
// Its tick makes the FE, so speeding it up multiplies its output. That's chapter 2: a
// Time Wand on The Cube, fuelled by Time Fluid, up to MAX_TICKS_PER_GAME_TICK. The Watch
// of Flowing Time is removed, and also tagged off in case a world already has one.

const FE_PER_TICK = 50
// Ticks per game tick that make FE, counting the normal one. Ticks past this are
// spent on nothing. A Time Wand at 2^n runs 1 + 2^n ticks, so 9 allows the 8x level and
// anything higher just wastes Time Fluid.
const MAX_TICKS_PER_GAME_TICK = 9

global.theCube = {
  id: 'kubejs:the_cube',
  fePerTick: FE_PER_TICK,
  maxTicksPerGameTick: MAX_TICKS_PER_GAME_TICK,
}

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
    .tagBlock('projecte:blacklist/time_watch')
    .blockEntity(entity => {
      entity.serverTicking()
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], FE_PER_TICK, 0, FE_PER_TICK, FE_PER_TICK)
    })
})
