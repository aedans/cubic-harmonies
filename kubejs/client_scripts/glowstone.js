// Says how redstone and glowstone dust turn into each other (server_scripts/glowstone.js). JEI doesn't
// show it.

ItemEvents.modifyTooltips(event => {
  event.add('minecraft:redstone', Text.gray('Left in sunlight for a minute, one in six turns to glowstone dust'))
  event.add('minecraft:glowstone_dust', Text.gray('Left in total darkness for a minute, fades into 6 redstone'))
})
