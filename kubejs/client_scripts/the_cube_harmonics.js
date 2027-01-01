// Explains The Cube, its harmonic coils and their resonators (startup_scripts/the_cube_harmonics*.js).
// Item notes are drawn by ultracube-tweaks; docs/DESIGN.md says how to write them.

ClientEvents.generateAssets('after_mods', event => {
  const harmonics = global.cubeHarmonics
  const dipoles = harmonics.dipoles
  const quadrupoles = harmonics.quadrupoles
  const octupoles = harmonics.octupoles
  const amount = number => String(number).replace(/\B(?=(\d{3})+$)/g, ',')

  const coil = (layer, use) => ({
    items: [layer.coilId],
    purpose: `Collects ${layer.name.toLowerCase()} from The Cube, within ${harmonics.coilRange} blocks`,
    use: use,
  })
  const resonator = (layer, use) => ({
    items: [layer.resonator.id],
    purpose: `Turns ${layer.name.toLowerCase()} into FE`,
    numbers: [`${amount(layer.resonator.fePerTick)} FE/t, ${amount(layer.resonator.fePerTick * layer.resonator.ticksPerSet)} FE per set`],
    use: use.concat([
      `Holds ${layer.resonator.buffer} of each. Destroys any more, other harmonics and any put in the wrong face`,
    ]),
  })

  event.json('cube_tweaks:item_notes/cube_harmonics', {
    notes: [
      {
        items: [global.theCube.id],
        purpose: 'Powers the blocks beside it, forever',
        numbers: [`Makes ${global.theCube.fePerTick} FE/t, holds ${amount(global.theCube.capacity)} FE and gives up to ${amount(global.theCube.maxOutput)} FE/t`],
        use: [
          'Gives off harmonics, which coils nearby collect for resonators to turn into more FE',
          'Breaking it loses the FE it holds',
          'Carried, it charges your FE items instead, and holds 72,900 FE for the Philosopher\'s Stone',
        ],
      },
      {
        items: [global.harmonicCrown.id],
        purpose: 'Every harmonic of The Cube, all at once',
        numbers: ['This is a good place to stop'],
      },
      coil(dipoles, [
        'Goes on one of The Cube\'s axes, with a coil at the same distance on the opposite side',
        'Unmatched and off-axis coils take a share as other items',
      ]),
      coil(quadrupoles, [
        'Goes on a diagonal between two of The Cube\'s axes. All four corners of the square need a coil',
      ]),
      coil(octupoles, [
        'Goes on a diagonal towards one of The Cube\'s corners. All eight corners need a coil',
      ]),
      resonator(dipoles, [
        'A set is one X, Y and Z Dipole',
        'X goes in east and west, Y top and bottom, Z north and south',
      ]),
      resonator(quadrupoles, [
        'A set is two each of XY, YZ, ZX, X²−Y² and Z²',
        'XY goes in north and south, YZ east and west, ZX top and bottom, X²−Y² and Z² any face',
      ]),
      resonator(octupoles, [
        'A set is one each of XYZ, X(Y²−Z²), Y(Z²−X²), Z(X²−Y²), X³, Y³ and Z³',
        'X goes in east and west, Y top and bottom, Z north and south, XYZ any face',
      ]),
    ],
  })
})
