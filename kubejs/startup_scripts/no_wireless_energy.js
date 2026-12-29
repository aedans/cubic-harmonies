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
  // Railcraft's charge network, which carries FE along wire and electric track. Its batteries
  // and Force Track Emitter take FE from any block beside them, and the rest only run on it.
  'railcraft:wire',
  'railcraft:nickel_iron_battery',
  'railcraft:nickel_zinc_battery',
  'railcraft:zinc_carbon_battery',
  'railcraft:zinc_carbon_battery_empty',
  'railcraft:zinc_silver_battery',
  'railcraft:zinc_silver_battery_empty',
  'railcraft:force_track_emitter',
  'railcraft:charge_meter',
  'railcraft:electric_locomotive',
  'railcraft:energy_minecart',
  'railcraft:electric_rail',
  'railcraft:high_speed_electric_transition_track',
  'railcraft:powered_rolling_machine',
  // Parts only the charge network's blocks are made of
  'railcraft:charge_motor',
  'railcraft:charge_coil',
  'railcraft:charge_terminal',
  'railcraft:charge_spool_large',
  'railcraft:charge_spool_medium',
  'railcraft:charge_spool_small',
]

// The batteries' electrodes, which make nothing else
const RAILCRAFT_ELECTRODE_METALS = ['brass', 'bronze', 'carbon', 'copper', 'gold', 'invar', 'iron', 'lead', 'nickel',
  'silver', 'steel', 'tin', 'zinc']
// Railcraft's electric track, in plain and high-speed kinds or plain only
const RAILCRAFT_ELECTRIC_TRACKS = ['track', 'locomotive_track', 'activator_track', 'booster_track',
  'delayed_locking_track', 'detector_track', 'junction_track', 'locking_track', 'messenger_track', 'throttle_track',
  'turnout_track', 'whistle_track', 'wye_track']
const RAILCRAFT_PLAIN_ELECTRIC_TRACKS = ['buffer_stop_track', 'control_track', 'coupler_track', 'disembarking_track',
  'dumping_track', 'embarking_track', 'gated_track', 'launcher_track', 'one_way_track', 'routing_track']

RAILCRAFT_ELECTRODE_METALS.forEach(metal => global.wirelessEnergy.push(`railcraft:${metal}_electrode`))
RAILCRAFT_ELECTRIC_TRACKS.forEach(kind => {
  global.wirelessEnergy.push(`railcraft:electric_${kind}`)
  global.wirelessEnergy.push(`railcraft:high_speed_electric_${kind}`)
})
RAILCRAFT_PLAIN_ELECTRIC_TRACKS.forEach(kind => global.wirelessEnergy.push(`railcraft:electric_${kind}`))
