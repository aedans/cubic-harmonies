// Items another mod in the pack already covers, each listed under what replaces it.
// Their recipes are removed in server_scripts/no_duplicates.js and they're hidden
// from JEI in client_scripts/no_duplicates.js.

global.duplicates = [
  // Black Hole Band on a Dark Matter Pedestal
  'justdirethings:itemcollector',
  // Just Dire Things' Time Wand, which speeds up one block at a time for Time Fluid
  'projecte:watch_of_flowing_time',
  // Cognition's Experience Obelisk, which also collects orbs and stores XP as fluid
  'projecte:mind_stone',
  'justdirethings:experienceholder',
  // Just Dire Things' Tier 2 Block Placer and Breaker, which pay FE per block. A row of
  // free Tier 1s would do the same job.
  'justdirethings:blockplacert1',
  'justdirethings:blockbreakert1',
]
