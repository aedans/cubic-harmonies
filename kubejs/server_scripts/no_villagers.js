// Stops global.villagers.mobs joining a level, whether they come from natural spawning,
// structures, patrols, spawn eggs, Soul Shards cages, a zombie spawning as its villager
// variant, or chunks saved before this script, and turns off raids and patrols.

global.villagers.mobs.forEach(id => {
  EntityEvents.spawned(id, event => event.cancel())
})

ServerEvents.loaded(event => {
  // A player's beds count as a village, so raids would still come without villagers
  event.server.runCommandSilent('gamerule disableRaids true')
  // The wandering trader's spawner still adds its two llamas when the trader is cancelled
  event.server.runCommandSilent('gamerule doTraderSpawning false')
  event.server.runCommandSilent('gamerule doPatrolSpawning false')
})
