// The Harmonic Crown (startup_scripts/the_cube_harmonics_crown.js), in the Ultimate Table: all fifteen harmonics and a Harmonic
// Noise in a ring around a crown's gold. The Octupole Coil in the middle is there because every octupole also crafts from the
// lower degrees, so the harmonics alone wouldn't take one.

const CROWN_SIZE = 5
const CROWN_SYMBOLS = 'ABCDEFGHIJKLMNOP'

// The ring's cells, from the top left and row by row
const crownPattern = () => {
  let next = 0
  const rows = []
  for (let row = 0; row < CROWN_SIZE; row++) {
    let cells = ''
    for (let col = 0; col < CROWN_SIZE; col++) {
      let edge = row === 0 || col === 0 || row === CROWN_SIZE - 1 || col === CROWN_SIZE - 1
      let middle = row === 2 && col === 2
      cells += edge ? CROWN_SYMBOLS.charAt(next++) : middle ? '*' : '#'
    }
    rows.push(cells)
  }
  return rows
}

ServerEvents.recipes(event => {
  const key = { '*': { item: global.cubeHarmonics.octupoles.coilId }, '#': { tag: 'c:storage_blocks/gold' } }
  global.harmonicCrown.harmonics.forEach((id, i) => { key[CROWN_SYMBOLS.charAt(i)] = { item: id } })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    tier: 4,
    pattern: crownPattern(),
    key: key,
    result: { id: global.harmonicCrown.id },
  }).id(global.harmonicCrown.id)
})
