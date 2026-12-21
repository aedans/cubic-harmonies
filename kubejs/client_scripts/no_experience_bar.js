// No Experience hides the XP bar but leaves health, armor, food and air where they sat above
// it. Lowering the HUD's starting height closes the gap, keeping a pixel between the hearts
// and the selected hotbar slot. Riding a horse shows its jump bar in that spot, so the HUD
// stays put then.

const EXPERIENCE_BAR_HEIGHT = 6

NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiLayerEvent$Pre', event => {
  if (String(event.name) != 'minecraft:player_health') return
  if (Client.player == null || Client.player.jumpableVehicle() != null) return
  Client.gui.leftHeight -= EXPERIENCE_BAR_HEIGHT
  Client.gui.rightHeight -= EXPERIENCE_BAR_HEIGHT
})
