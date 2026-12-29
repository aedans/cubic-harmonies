// Items another mod in the pack already covers, each listed under what replaces it.
// Their recipes are removed in server_scripts/no_duplicates.js and they're hidden
// from JEI in client_scripts/no_duplicates.js.

global.duplicates = [
  // Black Hole Band on a Dark Matter Pedestal
  'justdirethings:itemcollector',
  // Just Dire Things' Time Wand, which speeds up one block at a time for Time Fluid
  'projecte:watch_of_flowing_time',
  // Just Dire Things' Tier 2 Block Placer and Breaker, which pay FE per block. A row of
  // free Tier 1s would do the same job.
  'justdirethings:blockplacert1',
  'justdirethings:blockbreakert1',
  // Just Dire Things' Tier 2 machines, which pay FE per use. The Simple Clicker's fake
  // player mines with a held pickaxe, places blocks, scoops fluids with buckets and kills
  // mobs for free, which would rebuild the removed Tier 1 Placer and Breaker.
  'justdirethings:clickert1',
  'justdirethings:fluidplacert1',
  'justdirethings:blockswappert1',
  // Just Dire Things' Tier 2 Sensor and Dropper, which pay FE per scan and drop, where the
  // Tier 1s are free.
  'justdirethings:sensort1',
  'justdirethings:droppert1',
  // Just Dire Things' Tier 2 Block Breaker and Placer and the Harvest Goddess Band. Oritech's
  // frame machines break blocks with full drops, Fortune and Silk Touch without a tool.
  'oritech:machine_frame_block',
  'oritech:destroyer_block',
  'oritech:placer_block',
  'oritech:fertilizer_block',
  // The same breaking on Oritech's Enderic Laser, which stays for its energy beam.
  'oritech:machine_yield_addon',
  'oritech:machine_silk_touch_addon',
  'oritech:crop_filter_addon',
  'oritech:quarry_addon',
  // Soul Shards, and a Just Dire Things Clicker to kill mobs
  'oritech:machine_hunter_addon',
  // Just Dire Things' Treefeller upgrade, on an axe in a Tier 2 Block Breaker
  'oritech:treefeller_block',
  // Oritech's Pump, which cube-tweaks prices at 50 FE a fluid block like the Tier 2
  // Collector was
  'justdirethings:fluidcollectort1',
  'justdirethings:fluidcollectort2',
  // Soul Shards. Oritech's spawner takes a soul from any death nearby, so cheap deaths could
  // pay for any mob, bosses included.
  'oritech:spawner_controller_block',
  'oritech:spawner_cage_block',
  // Tiered Furnaces' Peltier furnaces at 1 FE a tick, and ProjectE's matter furnaces
  'oritech:powered_furnace_block',
  // Classic Pipes
  'oritech:item_pipe',
  'oritech:transparent_item_pipe',
  'oritech:framed_item_pipe',
  'oritech:item_pipe_duct_block',
  'oritech:fluid_pipe',
  'oritech:framed_fluid_pipe',
  'oritech:fluid_pipe_duct_block',
  'oritech:item_filter_block',
  'oritech:pipe_booster_block',
  // Just Dire Things' powered tools and Eclipse Alloy armor, whose abilities cost FE. The
  // Exo armor's work for free, and its chestplate carries 5,000,000 FE to charge the rest.
  'oritech:hand_drill',
  'oritech:chainsaw',
  'oritech:exo_helmet',
  'oritech:exo_chestplate',
  'oritech:exo_leggings',
  'oritech:exo_boots',
  // Extended Crafting's Auto Crafting Tables, which hold several recipes and pay FE per craft
  'minecraft:crafter',
  // The Auto Tables again, for PackagedAuto's Package Crafter. Its Package Crafting Machine Proxy only
  // reaches machines like it, and a second Packager does the Packager Extension's job.
  'packagedauto:crafter',
  'packagedauto:crafting_proxy',
  'packagedauto:proxy_marker',
  'packagedauto:packager_extension',
  // Classic Pipes, which carry items between storages through pipes. Ender Linkers share
  // one inventory between storages at any distance.
  'sophisticatedcore:ender_linker',
  // Classic Pipes, which pay FE for every item moved. Hoppers, hopper
  // minecarts, droppers and Sophisticated Storage's Hopper Upgrades move items between
  // inventories for free. Just Dire Things' Droppers only drop items into the world.
  'minecraft:hopper',
  'minecraft:hopper_minecart',
  'minecraft:dropper',
  'sophisticatedstorage:hopper_upgrade',
  'sophisticatedstorage:advanced_hopper_upgrade',
  // Just Dire Things' Tier 2 Dropper, Fluid Placer and Clicker, which pay FE per use. A
  // dispenser drops items, places and scoops fluids with buckets, and bone meals, shears
  // and bottles for free.
  'minecraft:dispenser',
  // Analog Redstone Suite's Precise Dispenser, which shoots items for free like a dispenser
  'arss:analog_dispenser',
  // The same machines. Classic Pipes' Flint Pipe dispenses whatever reaches its open end, for only
  // the FE of moving it through the pipe.
  'classicpipes:flint_pipe',
  // Tiered Furnaces
  'sophisticatedbackpacks:auto_smelting_upgrade',
  'sophisticatedbackpacks:auto_blasting_upgrade',
  'sophisticatedstorage:auto_smelting_upgrade',
  'sophisticatedstorage:auto_blasting_upgrade',
  'sophisticatedbackpacks:auto_smoking_upgrade',
  'sophisticatedstorage:auto_smoking_upgrade',
  // Oritech's Pump and Just Dire Things' Advanced Fluid Placer, which pay FE per fluid
  // block. A placed chest or tank with an Advanced Pump Upgrade drains and places fluid
  // blocks for free. The basic Pump Upgrade only makes the Advanced one.
  'sophisticatedbackpacks:pump_upgrade',
  'sophisticatedbackpacks:advanced_pump_upgrade',
  'sophisticatedstorage:pump_upgrade',
  'sophisticatedstorage:advanced_pump_upgrade',
  // Sophisticated Backpacks' Mob Catcher upgrade, in place of Just Dire Things' Creature Catcher
  'justdirethings:creaturecatcher',
  // Sophisticated Backpacks' and Storage's Magnet upgrades, in place of the Alchemical Bags'
  // item collection. Storage's Pickup upgrades too, which would sweep up items in a storage
  // minecart's path. The Backpacks' Pickup upgrades only fill a worn backpack, so they stay.
  'sophisticatedbackpacks:magnet_upgrade',
  'sophisticatedbackpacks:advanced_magnet_upgrade',
  'sophisticatedstorage:magnet_upgrade',
  'sophisticatedstorage:advanced_magnet_upgrade',
  'sophisticatedstorage:pickup_upgrade',
  'sophisticatedstorage:advanced_pickup_upgrade',
  // Nova catalysts' Rejuvenation Catalyst, which regrows ore. Off until the Paradox Machine has
  // a use of its own (TODO.md).
  'justdirethings:paradoxmachine',
  // ProjectE's Destruction Catalyst, in place of Railcraft's Tunnel Bore, which mines a 3×3
  // tunnel and lays track as it goes
  'railcraft:tunnel_bore',
  'railcraft:bronze_tunnel_bore_head',
  'railcraft:iron_tunnel_bore_head',
  'railcraft:steel_tunnel_bore_head',
  'railcraft:diamond_tunnel_bore_head',
  'railcraft:netherite_tunnel_bore_head',
  // Just Dire Things' Advanced Clicker, which feeds and breeds animals for FE a click, in
  // place of Railcraft's Feed Station
  'railcraft:feed_station',
  // Extended Crafting's Basic Table and Basic Auto Table, in place of Railcraft's Rolling Machine, a crafting grid
  // that pipes can't reach (server_scripts/rolling.js)
  'railcraft:manual_rolling_machine',
  // Oritech's Pulverizer and Fragmentor, in place of Railcraft's Crusher, which doubles ores
  'railcraft:crusher',
  // Sophisticated Storage's chests and barrels, and Storage in Motion's minecarts. Structures
  // still generate the vanilla blocks, which drop Sophisticated ones
  // (data/minecraft/loot_table/blocks).
  'minecraft:chest',
  'minecraft:trapped_chest',
  'minecraft:barrel',
  'minecraft:chest_minecart',
  // The same chests, for Vanilla Backport's copper ones. Copper Golems, which sort them, are off in its config, since
  // they move items for free.
  'minecraft:copper_chest',
  'minecraft:exposed_copper_chest',
  'minecraft:weathered_copper_chest',
  'minecraft:oxidized_copper_chest',
  'minecraft:waxed_copper_chest',
  'minecraft:waxed_exposed_copper_chest',
  'minecraft:waxed_weathered_copper_chest',
  'minecraft:waxed_oxidized_copper_chest',
  // Vanilla Backport's Copper Nugget, which newer versions of the game have too
  'oritech:copper_nugget',
  // Iron Ladders' Iron to Netherite Ladders, which take Just Dire Things' goo materials
  // (server_scripts/ladders.js). These would be cheap ways around them.
  'ironladders:tin_ladder',
  'ironladders:aluminium_ladder',
  'ironladders:bronze_ladder',
  'ironladders:lead_ladder',
  'ironladders:silver_ladder',
  'ironladders:steel_ladder',
  'ironladders:platinum_ladder',
  'ironladders:obsidian_ladder',
  'ironladders:crying_obsidian_ladder',
  'ironladders:bedrock_ladder',
]
