// Items that make FE outside The Cube. Their recipes are removed in
// server_scripts/no_generators.js and they're hidden from JEI in
// client_scripts/no_generators.js. Just Dire Things and Oritech have no config to turn
// them off. Tiered Furnaces' Peltier element does, in config/tieredfurnaces-common.toml.
// Oritech's Overcharged Crystal is an ingredient, so it stays; ultracube-tweaks stops it
// charging the energy storage it sits in.

global.generators = [
  'justdirethings:generatort1',
  'justdirethings:generatorfluidt1',
  'justdirethings:pocket_generator',
  'oritech:basic_generator_block',
  'oritech:bio_generator_block',
  'oritech:lava_generator_block',
  'oritech:fuel_generator_block',
  'oritech:big_solar_panel_block',
  // Steam from a boiler on any of the generators above
  'oritech:steam_boiler_addon',
  'oritech:steam_engine_block',
  // Tachyons from particle collisions, up to four times the FE spent accelerating them
  'oritech:particle_collector_block',
  // The nuclear reactor
  'oritech:reactor_controller',
  'oritech:reactor_wall',
  'oritech:reactor_rod',
  'oritech:reactor_double_rod',
  'oritech:reactor_quad_rod',
  'oritech:reactor_reflector',
  'oritech:reactor_vent',
  'oritech:reactor_heat_pipe',
  'oritech:reactor_condenser',
  'oritech:reactor_fuel_port',
  'oritech:reactor_absorber_port',
  'oritech:reactor_energy_port',
  'oritech:reactor_redstone_port',
  // Railcraft's steam engines and turbine, which turn steam from its boilers into FE. The
  // boilers stay for its steam locomotives.
  'railcraft:hobbyist_steam_engine',
  'railcraft:commercial_steam_engine',
  'railcraft:industrial_steam_engine',
  'railcraft:steam_turbine',
  'railcraft:turbine_blade',
  'railcraft:turbine_disk',
  'railcraft:turbine_rotor',
]
