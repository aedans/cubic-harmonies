// Items that carry FE away from where it's made: anything that moves it wirelessly,
// energy storage that keeps its charge as an item, Oritech's Energy Transmission Pole,
// which links to a pole 50 to 1,000 blocks away, and Oritech's energy cables, which feed
// a whole network. Machines take FE from a Cube next to them. Their recipes are removed in
// server_scripts/no_wireless_energy.js and they're hidden from JEI in
// client_scripts/no_wireless_energy.js. Oritech's Enderic Laser can also beam FE, but only
// to the one block it aims at, so it stays.

global.wirelessEnergy = [
  'justdirethings:energytransmitter',
  'oritech:small_storage_block',
  'oritech:power_pole_block',
  'oritech:energy_pipe',
  'oritech:framed_energy_pipe',
  'oritech:energy_pipe_duct_block',
  'oritech:superconductor',
  'oritech:framed_superconductor',
  'oritech:superconductor_duct_block',
  // The Enderic Railgun, which carries 5,000,000 FE and beams it into any block
  'oritech:portable_laser',
  // Sophisticated Backpacks' Battery Upgrade, which turns backpack slots into FE storage
  'sophisticatedbackpacks:battery_upgrade',
]
