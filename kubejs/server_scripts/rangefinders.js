// Cube Tweaks' Rangefinders and their Tuner come without recipes. Each Rangefinder is a compass and
// one of Railcraft's Receiver Circuits, in what its Orest's dimension gives. The Overworld has no
// compressed copy to mine, so the Orest's takes steel and plain lapis blocks. The deeper nethers are
// compressed already, so the Nether Orest's takes gold and compressed quartz.
//
// The Tuner is a lodestone in Magnetic Coils (steel and nickel) and the compressed obsidian that
// Nether 2's portal is built from. One tunes every Rangefinder, so there's no cheaper machine recipe.

const RANGEFINDERS = [
  { id: 'cube_tweaks:orest_rangefinder', metal: '#c:ingots/steel', gem: '#c:storage_blocks/lapis' },
  { id: 'cube_tweaks:nether_orest_rangefinder', metal: '#c:ingots/gold', gem: 'compress:minecraft/quartz_block/1' },
]
const RANGEFINDER_TUNER = 'cube_tweaks:rangefinder_tuner'

ServerEvents.recipes(event => {
  RANGEFINDERS.forEach(rangefinder => {
    event.shaped(rangefinder.id, ['MRM', 'GCG', 'MGM'], {
      M: rangefinder.metal,
      R: 'railcraft:receiver_circuit',
      G: rangefinder.gem,
      C: 'minecraft:compass',
    }).id(rangefinder.id)
  })

  event.shaped(RANGEFINDER_TUNER, ['OMO', 'MLM', 'OMO'], {
    O: 'compress:minecraft/obsidian/1',
    M: 'oritech:magnetic_coil',
    L: 'minecraft:lodestone',
  }).id(RANGEFINDER_TUNER)
})
