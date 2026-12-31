// Players stand in a portal for 1 second, not 4. Every nether below the first is another portal, so the wait added up.
// Nether Cubed's portals read this rule too.

ServerEvents.loaded(event => {
  event.server.runCommandSilent('gamerule playersNetherPortalDefaultDelay 20')
})
