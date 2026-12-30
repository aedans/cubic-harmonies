// Shows how the harmonic coils and resonators work (startup_scripts/the_cube_harmonics*.js).

ItemEvents.modifyTooltips(event => {
  const harmonics = global.cubeHarmonics
  const dipoles = harmonics.dipoles
  const quadrupoles = harmonics.quadrupoles
  const octupoles = harmonics.octupoles
  const fe = resonator => resonator.fePerTick * resonator.ticksPerSet

  event.add(global.theCube.id, [
    Text.gray(`Makes ${global.theCube.fePerTick} FE/t out of every face, and harmonics for coils nearby`),
    Text.gray(`Carried, makes ${global.theCube.fePerTick} FE/t into your FE items and holds 72,900 for the Philosopher's Stone`),
  ])

  event.add(global.harmonicCrown.id, [
    Text.gray('Every harmonic of The Cube, all at once'),
    Text.gray('This is a good place to stop'),
  ])

  event.add(dipoles.coilId, [
    Text.gray(`Collects The Cube's dipoles within ${harmonics.coilRange} blocks, on its axes`),
    Text.gray('Makes dipoles when matched by a coil at the same distance on the opposite side'),
    Text.gray('Unmatched and off-axis coils take a share as other items'),
  ])
  event.add(dipoles.resonator.id, [
    Text.gray(`Turns one X, Y and Z Dipole into ${fe(dipoles.resonator)} FE, at ${dipoles.resonator.fePerTick} FE/t`),
    Text.gray('X Dipoles go in east and west, Y top and bottom, Z north and south'),
    Text.gray(`Holds ${dipoles.resonator.buffer} of each. Destroys any more, other harmonics and any put in the wrong face`),
  ])
  event.add(quadrupoles.coilId, [
    Text.gray(`Collects The Cube's quadrupoles within ${harmonics.coilRange} blocks, on the diagonals`),
    Text.gray('between two of its axes. Makes quadrupoles when all four corners of the square'),
    Text.gray('hold a coil'),
  ])
  event.add(quadrupoles.resonator.id, [
    Text.gray(`Turns two each of XY, YZ, ZX, X²−Y² and Z² Quadrupoles into ${fe(quadrupoles.resonator)} FE,`),
    Text.gray(`at ${quadrupoles.resonator.fePerTick} FE/t. XY goes in north and south, YZ east and west,`),
    Text.gray('ZX top and bottom; X²−Y² and Z² through any face'),
    Text.gray(`Holds ${quadrupoles.resonator.buffer} of each. Destroys any more, other harmonics and any put in the wrong face`),
  ])
  event.add(octupoles.coilId, [
    Text.gray(`Collects The Cube's octupoles within ${harmonics.coilRange} blocks, on the diagonals`),
    Text.gray('towards its corners. Makes XYZ Octupoles when all eight corners hold a coil'),
  ])
  event.add(octupoles.resonator.id, [
    Text.gray(`Turns one each of XYZ, X(Y²−Z²), Y(Z²−X²), Z(X²−Y²), X³, Y³ and Z³ Octupoles into`),
    Text.gray(`${fe(octupoles.resonator)} FE, at ${octupoles.resonator.fePerTick} FE/t. X goes in east and west, Y top and`),
    Text.gray('bottom, Z north and south; XYZ through any face'),
    Text.gray(`Holds ${octupoles.resonator.buffer} of each. Destroys any more, other harmonics and any put in the wrong face`),
  ])
})
