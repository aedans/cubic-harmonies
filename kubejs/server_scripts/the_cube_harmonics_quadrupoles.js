// Runs the Quadrupole Resonator and adds the recipes for the coil, the resonator and the two
// components crafted from monopoles (startup_scripts/the_cube_harmonics_quadrupoles.js).
//
// The resonator empties every face into its buffer each tick, so no face ever blocks; what
// arrives past the buffer's limit is lost. It burns each input's count over ticksPerSet ticks,
// making fePerTick each tick, and waits while its FE buffer has no room. Buffer counts and the
// burn left are kept in its persistent data. Right-clicking it with an empty hand shows its FE
// and buffer in chat.

// The Quadrupole Coil and Resonator are crafted in the Elite Table, which takes Dark Matter
// (table_tiers.js), each around its dipole counterpart. The coil takes a level-2 compressed steel
// block and a level-1 brass block, and the resonator level-2 Luminessence blocks, for automating both at scale. Twelve coils make the three squares,
// two a craft.
const quadrupoleTableIngredient = id => id.startsWith('#') ? { tag: id.substring(1) } : { item: id }
const quadrupoleTableKey = key => {
  const ingredients = {}
  Object.keys(key).forEach(symbol => { ingredients[symbol] = quadrupoleTableIngredient(key[symbol]) })
  return ingredients
}

ServerEvents.recipes(event => {
  const quadrupoles = global.cubeHarmonics.quadrupoles
  // Energite and Celestigem on the diagonals, like the coils around The Cube
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 3,
    pattern: ['DSSWSSD', 'SEGMGES', 'SLEFELS', 'PMFCFMP', 'SLEFELS', 'SEGMGES', 'DSSBSSD'],
    key: quadrupoleTableKey({
      D: 'projecte:dark_matter',
      S: 'railcraft:steel_plate',
      P: 'oritech:motor',
      W: 'compress:oritech/steel_block/2',
      B: 'compress:railcraft/brass_block/1',
      E: 'oritech:energite_ingot',
      G: 'justdirethings:celestigem',
      L: 'oritech:enderic_lens',
      M: 'oritech:magnetic_coil',
      F: 'oritech:flux_gate',
      C: global.cubeHarmonics.dipoles.coilId,
    }),
    result: { id: quadrupoles.coilId, count: 2 },
  }).id(quadrupoles.coilId)

  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 3,
    pattern: ['AGAQAGA', 'GFDHDFG', 'ADEXEDA', 'KHXRXHK', 'ADEXEDA', 'GFDHDFG', 'AGAQAGA'],
    key: quadrupoleTableKey({
      A: 'minecraft:amethyst_block',
      G: 'justdirethings:celestigem',
      K: 'extendedcrafting:elite_catalyst',
      F: 'oritech:flux_gate',
      D: 'projecte:dark_matter',
      H: 'oritech:advanced_battery',
      Q: 'compress:extendedcrafting/luminessence_block/2',
      E: 'oritech:energite_block',
      X: 'projecte:red_matter',
      R: global.cubeHarmonics.dipoles.resonator.id,
    }),
    result: { id: quadrupoles.resonator.id },
  }).id(quadrupoles.resonator.id)
})

// x²-y² is X against Y; 3z²-r² = 2z²-x²-y² is two Z against X and Y. At eight per craft, one
// monopole per axis a second feeds two burns a second.
ServerEvents.recipes(event => {
  const quadrupoles = global.cubeHarmonics.quadrupoles
  event.shapeless(Item.of(quadrupoles.x2y2Id, 8), ['kubejs:x_monopole', 'kubejs:y_monopole'])
    .id('kubejs:x2_y2_quadrupole')
  event.shapeless(Item.of(quadrupoles.z2Id, 8), ['kubejs:z_monopole', 'kubejs:z_monopole', 'kubejs:x_monopole', 'kubejs:y_monopole'])
    .id('kubejs:z2_quadrupole')
})

const bufferKey = itemId => `buffer ${itemId}`

BlockEvents.blockEntityTick(global.cubeHarmonics.quadrupoles.resonator.id, event => {
  const resonator = global.cubeHarmonics.quadrupoles.resonator
  const entity = event.block.entity
  const data = entity.persistentData

  resonator.sides.forEach(side => {
    const slot = entity.attachments.get(side)
    const stack = slot.getStackInSlot(0)
    if (stack.isEmpty()) return
    const key = bufferKey(String(stack.id))
    const count = stack.count
    data.putInt(key, Math.min(resonator.buffer, data.getInt(key) + count))
    slot.extractItem(0, count, false)
  })

  const energy = entity.attachments.get('energy')
  if (energy.getEnergyStored() + resonator.fePerTick > energy.getMaxEnergyStored()) return
  let burn = data.getInt('burn')
  if (burn == 0) {
    if (resonator.inputs.some(input => data.getInt(bufferKey(input.itemId)) < input.count)) return
    resonator.inputs.forEach(input => {
      const key = bufferKey(input.itemId)
      data.putInt(key, data.getInt(key) - input.count)
    })
    burn = resonator.ticksPerSet
  }
  energy.addEnergy(resonator.fePerTick, false)
  data.putInt('burn', burn - 1)
})

BlockEvents.rightClicked(global.cubeHarmonics.quadrupoles.resonator.id, event => {
  if (String(event.hand) != 'MAIN_HAND' || !event.item.isEmpty()) return
  const resonator = global.cubeHarmonics.quadrupoles.resonator
  const entity = event.block.entity
  const data = entity.persistentData
  const energy = entity.attachments.get('energy')
  const burn = data.getInt('burn')
  const inputs = resonator.inputs.map(input => ({
    name: String(Item.of(input.itemId).getHoverName().getString()),
    count: data.getInt(bufferKey(input.itemId)),
    needed: input.count,
  }))
  const missing = inputs.filter(input => input.count < input.needed).map(input => input.name)
  const burnText = burn > 0 ? `burning, ${burn} ticks left` : 'not burning'
  event.player.tell(Text.gold(`${energy.getEnergyStored()} / ${energy.getMaxEnergyStored()} FE, ${burnText}`))
  event.player.tell(Text.gray(inputs.map(input => `${input.count}/${resonator.buffer} ${input.name}`).join(', ')))
  if (burn == 0 && missing.length > 0) event.player.tell(Text.gray(`Waiting for ${missing.join(', ')}`))
})
