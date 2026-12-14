// Items that make FE outside The Cube. Their recipes are removed in
// server_scripts/no_generators.js and they're hidden from JEI in
// client_scripts/no_generators.js. Just Dire Things and Iron Furnaces have no config
// to turn them off.

global.generators = [
  'justdirethings:generatort1',
  'justdirethings:generatorfluidt1',
  'justdirethings:pocket_generator',
  'ironfurnaces:augment_generator',
  // The Rainbow Furnace and the parts only it uses
  'ironfurnaces:million_furnace',
  'ironfurnaces:rainbow_core',
  'ironfurnaces:rainbow_plating',
  'ironfurnaces:rainbow_coal',
]
