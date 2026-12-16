// Shows how the harmonic coils and resonators work (startup_scripts/the_cube_harmonics*.js).

ItemEvents.modifyTooltips(event => {
  const harmonics = global.cubeHarmonics
  const dipoles = harmonics.dipoles
  const quadrupoles = harmonics.quadrupoles
  const fe = resonator => resonator.fePerTick * resonator.ticksPerSet
  const details = Text.darkGray('Right-click with an empty hand for details')

  event.add(global.theCube.id, [
    Text.gray(`Makes ${global.theCube.fePerTick} FE/t out of every face, and harmonics for coils nearby`),
    details,
  ])

  event.add(dipoles.coilId, [
    Text.gray(`Collects The Cube's dipoles within ${harmonics.coilRange} blocks, on its axes`),
    Text.gray('Makes dipoles when matched by a coil at the same distance on the opposite side'),
    Text.gray('Unmatched and off-axis coils take a share as other items'),
    details,
  ])
  event.add(dipoles.resonator.id, [
    Text.gray(`Turns one X, Y and Z Dipole into ${fe(dipoles.resonator)} FE, at ${dipoles.resonator.fePerTick} FE/t`),
    Text.gray('X Dipoles go in east and west, Y top and bottom, Z north and south'),
    details,
  ])
  event.add(quadrupoles.coilId, [
    Text.gray(`Collects The Cube's quadrupoles within ${harmonics.coilRange} blocks, on the diagonals`),
    Text.gray('between two of its axes. Makes quadrupoles when all four corners of the square'),
    Text.gray('hold a coil; the sign alternates around the square'),
    details,
  ])
  event.add(quadrupoles.resonator.id, [
    Text.gray(`Turns +XY, −XY, +YZ, −YZ, +ZX, −ZX and two each of X²−Y² and Z² into ${fe(quadrupoles.resonator)} FE,`),
    Text.gray(`at ${quadrupoles.resonator.fePerTick} FE/t. +XY goes in south, −XY north, +YZ east, −YZ west,`),
    Text.gray('+ZX up and −ZX down; X²−Y² and Z² through any face'),
    Text.gray(`Holds ${quadrupoles.resonator.buffer} of each; any more is lost`),
    details,
  ])
})
