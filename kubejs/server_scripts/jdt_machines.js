// Just Dire Things' Tier 2 machines were made from their removed Tier 1s (startup_scripts/no_duplicates.js), so each
// takes its Tier 1's recipe instead: Ferricore (Blazegold for the Swapper) and lapis around the block it's built on,
// with a diamond, Eye of Ender, Ender Pearl or redstone on top. The Clicker takes an Ender Pearl in place of the
// Eye, without its blaze powder, so it comes before the Nether. The Placer, Clicker and Fluid Placer take a piston in
// place of the removed dispenser, and the Dropper an observer in place of the removed dropper.
//
// By hand each takes four whole blocks of the metal, which is enough for the first few. Oritech's Assembler makes one
// from a single ingot and one of each other part, for a factory that uses many.

const JDT_MACHINES = [
  { tier2: 'blockplacert2', metal: 'ferricore', top: 'minecraft:diamond', core: 'minecraft:piston' },
  { tier2: 'blockbreakert2', metal: 'ferricore', top: 'minecraft:diamond', core: 'minecraft:observer' },
  { tier2: 'clickert2', metal: 'ferricore', top: 'minecraft:ender_pearl', core: 'minecraft:piston' },
  { tier2: 'fluidplacert2', metal: 'ferricore', top: 'minecraft:bucket', core: 'minecraft:piston' },
  { tier2: 'blockswappert2', metal: 'blazegold', top: 'minecraft:ender_eye', core: 'minecraft:observer' },
  { tier2: 'sensort2', metal: 'ferricore', top: 'minecraft:ender_eye', core: 'minecraft:observer' },
  { tier2: 'droppert2', metal: 'ferricore', top: 'minecraft:redstone', core: 'minecraft:observer' },
]
const JDT_ASSEMBLER_TICKS = 96

ServerEvents.recipes(event => {
  JDT_MACHINES.forEach(machine => {
    const id = `justdirethings:${machine.tier2}`
    event.remove({ id: id })
    event.shaped(id, ['fdf', 'lol', 'frf'], {
      f: `justdirethings:${machine.metal}_block`,
      d: machine.top,
      l: 'minecraft:lapis_lazuli',
      o: machine.core,
      r: 'minecraft:redstone',
    }).id(id)
    event.custom({
      type: 'oritech:assembler',
      ingredients: [`justdirethings:${machine.metal}_ingot`, machine.top, machine.core, 'minecraft:lapis_lazuli'].map(item => ({ item: item })),
      results: [{ id: id, count: 1 }],
      time: JDT_ASSEMBLER_TICKS,
    }).id(`cube:assembler/${machine.tier2}`)
  })
})
