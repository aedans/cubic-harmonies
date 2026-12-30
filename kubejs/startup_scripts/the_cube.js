// The Cube: the pack's only source of FE. It makes a constant FE_PER_TICK and pushes it
// out of every side into whatever accepts FE. Pipes can also pull it. Generation itself
// happens in server_scripts/the_cube.js, which reads the rate from global.theCube.
// Its tick makes the FE, so speeding it up would multiply its output: the Time Wand and
// the Watch of Flowing Time are tagged off, and the Watch is also removed.

const FE_PER_TICK = 50
// Ticks per game tick that make FE, counting the normal one. Ticks past this are spent
// on nothing, in case some other accelerator gets through.
const MAX_TICKS_PER_GAME_TICK = 1
// Ticks of output its FE buffer holds. Only battery blocks store more, so FE nothing takes is lost.
const BUFFER_TICKS = 2

global.theCube = {
  id: 'kubejs:the_cube',
  fePerTick: FE_PER_TICK,
  maxTicksPerGameTick: MAX_TICKS_PER_GAME_TICK,
  bufferTicks: BUFFER_TICKS,
}

StartupEvents.registry('block', event => {
  event.create('the_cube')
    .displayName('The Cube')
    .soundType('amethyst')
    .mapColor('color_cyan')
    .hardness(5)
    .resistance(1200)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('projecte:blacklist/time_watch')
    .tagBlock('justdirethings:tick_speed_deny')
    // Quartz Pipes only join blocks with this tag
    .tagBlock('cube_tweaks:powers_quartz_pipes')
    // Energy Pipes joined to it stay off Battery Boxes, which they don't charge
    .tagBlock('cube_tweaks:keeps_cables_off_boxes')
    .blockEntity(entity => {
      entity.serverTicking()
      // No sides listed means every side. Capacity, max receive, max extract, auto output.
      entity.energyStorage('energy', [], FE_PER_TICK * BUFFER_TICKS, 0, FE_PER_TICK * BUFFER_TICKS, FE_PER_TICK * BUFFER_TICKS)
    })
})
