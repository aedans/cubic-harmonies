// Shows how far ProjectE's Black Hole Band pulls items: 5 blocks from the wearer or an
// Alchemical Chest, and 4 from a Dark Matter Pedestal.

ItemEvents.modifyTooltips(event => {
  event.add('projecte:black_hole_band', [
    Text.gray('Pulls items within 5 blocks of you, or of an Alchemical Chest it\'s in'),
    Text.gray('On a Dark Matter Pedestal, pulls items within 4 blocks into a chest next to it'),
  ])
})
