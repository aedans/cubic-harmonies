// Runs the Harmonic Resonator (startup_scripts/the_cube_harmonics_dipoles.js). It burns one X,
// Y and Z Dipole over ticksPerSet ticks, making fePerTick each tick, and waits while its buffer
// has no room so no FE is lost. The burn left is kept in its persistent data. Right-clicking it
// with an empty hand shows its FE and dipoles in chat.
//
// The Dipole Coil and Harmonic Resonator are crafted in the Advanced Table, which arrives after
// batteries and the Enderic Laser (table_tiers.js). Six coils make the three pairs, two a craft.
// The coil's grid is a dipole too: brass and Redstone Ingots on one pole, their duals bronze and
// Ender Ingots on the other, each pole capped with a level-1 compressed block of its ingot. The
// resonator is built around a level-1 Luminessence block. Compressed blocks stand for automating
// a material: higher tiers take them at higher levels.

BlockEvents.blockEntityTick(global.cubeHarmonics.dipoles.resonator.id, event => {
  const dipoles = global.cubeHarmonics.dipoles
  const resonator = dipoles.resonator
  const entity = event.block.entity
  const data = entity.persistentData
  const energy = entity.attachments.get('energy')
  if (energy.getEnergyStored() + resonator.fePerTick > energy.getMaxEnergyStored()) return
  let burn = data.getInt('burn')
  if (burn == 0) {
    const slots = dipoles.axes.map(axis => entity.attachments.get(axis.axis))
    if (slots.some(slot => slot.getStackInSlot(0).isEmpty())) return
    slots.forEach(slot => slot.extractItem(0, 1, false))
    burn = resonator.ticksPerSet
  }
  energy.addEnergy(resonator.fePerTick, false)
  data.putInt('burn', burn - 1)
})

BlockEvents.rightClicked(global.cubeHarmonics.dipoles.resonator.id, event => {
  if (String(event.hand) != 'MAIN_HAND' || !event.item.isEmpty()) return
  const dipoles = global.cubeHarmonics.dipoles
  const entity = event.block.entity
  const energy = entity.attachments.get('energy')
  const counts = dipoles.axes.map(axis => {
    const stack = entity.attachments.get(axis.axis).getStackInSlot(0)
    return { name: `${axis.axis.toUpperCase()} Dipole`, count: stack.isEmpty() ? 0 : stack.count }
  })
  const burn = entity.persistentData.getInt('burn')
  const missing = counts.filter(input => input.count == 0).map(input => input.name)
  const burnText = burn > 0 ? `burning, ${burn} ticks left` : 'not burning'
  event.player.tell(Text.gold(`${energy.getEnergyStored()} / ${energy.getMaxEnergyStored()} FE, ${burnText}`))
  event.player.tell(Text.gray(counts.map(input => `${input.count} ${input.name}`).join(', ')))
  if (burn == 0 && missing.length > 0) event.player.tell(Text.gray(`Waiting for ${missing.join(', ')}`))
})

const dipoleTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const dipoleTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = dipoleTableIngredient(key[symbol]) })
  return ingredients
}

ServerEvents.recipes(event => {
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 2,
    pattern: ['KRWRK', 'RBIBR', 'MIEIM', 'NZIZN', 'KNVNK'],
    key: dipoleTableKey({
      K: '#c:storage_blocks/copper',
      R: 'extendedcrafting:redstone_ingot',
      N: 'extendedcrafting:ender_ingot',
      W: 'compress:extendedcrafting/redstone_ingot_block/1',
      V: 'compress:extendedcrafting/ender_ingot_block/1',
      M: 'oritech:magnetic_coil',
      B: 'railcraft:brass_ingot',
      Z: 'railcraft:bronze_ingot',
      I: 'justdirethings:ferricore_ingot',
      E: 'oritech:electrum_block',
    }),
    result: { id: global.cubeHarmonics.dipoles.coilId, count: 2 },
  }).id(global.cubeHarmonics.dipoles.coilId)

  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 2,
    pattern: ['AFMFA', 'FPBPF', 'MBKBM', 'FPBPF', 'AFMFA'],
    key: dipoleTableKey({
      A: 'minecraft:amethyst_block',
      F: 'oritech:fluxite',
      P: 'oritech:processing_unit',
      M: 'oritech:machine_plating_block',
      B: 'oritech:basic_battery',
      K: 'compress:extendedcrafting/luminessence_block/1',
    }),
    result: { id: global.cubeHarmonics.dipoles.resonator.id },
  }).id(global.cubeHarmonics.dipoles.resonator.id)
})
