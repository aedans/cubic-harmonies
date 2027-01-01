# Pricing

What things cost in Cubic Harmonies, and why. The Cube is the only FE source, so every price is measured against it. When
a price changes, change it here too.

## Exchange rates

| Unit | Worth | Why |
|---|---|---|
| The Cube | 50 FE/t | `startup_scripts/the_cube.js`; nothing can speed it up, the Time Wand included. It holds 600,000 FE and gives up to 1,000 FE/t |
| 1 EMC, as what work is worth | 2 FE | Derived EMC values count a recipe's FE at this rate (Derived EMC values, below) |
| 1 EMC, condensed | 3 FE | ProjectFE charges 1.5 FE per EMC (`fePerEmc`, `config/projectfe-server.toml`) to burn something and again to spend it. That's half as much again as the work it skips, so condensing is always the dear way. It's set by the first farms, below |
| Each item made from or turned into EMC | 100 FE | ProjectFE's `flatFePerItem` |

The condensing rate is set by how long a player waits on the condenser while building the first farms, with every part condensed and nothing mined:

| First farm | EMC | The Cube full | The Cube empty |
|---|---|---|---|
| Ferricore: goo, a Breaker, a Placer, a Clicker | 111k | under 1 min | 6 min |
| Zombies: a Soul Cage, a shard, a Clicker, a sword | 233k | 2 min | 12 min |
| The same, with the soul sand condensed loose | 233k | 6 min | 16 min |
| Ore: a Deep Drill and a laser, without the wood | 117k | under 1 min | 6 min |
| Ore, with the wood | 1.2M | 50 min | 60 min |

- At 1 FE, before The Cube held any, zombies took 8 minutes. At 2 FE the drill takes over an hour, past what a bulk gate should (`DESIGN.md`, Recipes).
- The drill's wood is the tree farm's job. The Soul Cage is most of the zombie farm, in 2,592 soul sand and 64 lapis, so if that farm drags,
  cut its soul sand before the rate.
- Worked out from recipes, not played, and without the 100 FE for each item burned, 1 to 3 minutes more for zombies. Finding enough to burn may be the real limit.
- Factories barely notice the rate, since they condense almost nothing.
- The flat 100 FE an item is what cheap items like cobblestone cost, and compressing gets around it: a double compressed block is 81 items for one
  fee. Loose, a cage's soul sand pays it 2,592 times, 259k FE, so the Soul Shards quest says to compress it. Raising the fee would mostly hurt
  players who haven't noticed, and the Philosopher's Stone and the carried Cube's 72,900 FE are priced by it.

## Base prices

Every derived price is built from these.

| Action | Price | Set by |
|---|---|---|
| Place a block | 50 FE (25 EMC) | Block Placer (Tier 2), `cube_tweaks-server.toml` |
| Break a block | 50 FE (25 EMC) | Just Dire Things' powered tools, and about what a Block Breaker (Tier 2) takes for an ore without Efficiency |
| Click | 50 FE | Clicker (Tier 2) |
| Place or pump a fluid block | 50 FE | Fluid Placer (Tier 2), Oritech's Pump |
| Clear a block of oil | 100 FE | Philosopher's Stone, ProjectFE's flat price, since air has no EMC. The FE has to be in the player's inventory |
| Swap a block | 50 FE | Block Swapper (Tier 2) |
| Drop an item | 25 FE | Dropper (Tier 2) |
| Scan | 10 FE | Sensor (Tier 2) |
| Smelt an item | 200 FE (100 EMC) | Peltier Element at 1 FE/t, `config/tieredfurnaces-common.toml` |
| A minute of waiting | 400 FE (200 EMC) | What a Time Wand spends to skip it, below. Counted in 3-second units of 10 EMC, since ProjectE rounds fractions down |
| A point of durability | about 7 FE | ProjectE's Repair Talisman mends 1 a second on each item, at the waiting rate. There's no XP (No Experience), so no Mending |
| Moving a farm's drop | 25 FE | An allowance, as much as a Dropper's drop. A stack takes about 8 FE through 40 plain pipes, and drops often travel one to a stack, plus batteries to carry to a cage in another dimension |
| A kill | what the mob's common drops are worth | Rotten Flesh, Gunpowder and Bones at 384, so a common mob's kill is worth roughly 400 EMC |

### Time

A Time Wand click doubles the speed, up to 256×, and costs the new speed × 100 FE and × 10 mB of Time Fluid
(`config/justdirethings-server.toml`). Each click lasts 600 ticks, and gives back half the time already spent.
Reaching speed `s` takes clicks costing 2 + 4 + … + `s`, about 2`s` × 100 FE, for about `s` × 600 extra ticks. So a
skipped tick costs about ⅓ FE and 1/30 mB of Time Fluid, whatever the speed: 400 FE a minute.

Time Fluid is left out of the price. A Time Crystal (below) turns a Polymorphic Fluid source into 1,000 mB, about
25 skipped minutes, so the fluid would add roughly as much again; counting it would make the rate depend on itself.

## Machines and abilities

The amounts players see are in tooltips; these are where they're set.

- Just Dire Things' Tier 2 machines and Oritech's Pump: `cube_tweaks-server.toml`, the base prices above.
- The Block Breaker: 5 FE a tick it works on a block and 5 to finish it, so a faster tool or Efficiency saves FE. EMC values still
  count a break as 50 FE.

  | Tool | Ore | Obsidian |
  |---|---|---|
  | Diamond | 65 | 945 |
  | Dark Matter | 40 | 545 |
  | Dark Matter, Efficiency V | 20 | 195 |

  Anything soft enough to break in a tick, like crops, is 10.
- Trees: a Breaker pays one log's FE for a whole tree felled with Treefeller (cube-tweaks `Felling`). Just Dire Things makes the break take
  as long as every log, so paid by time it saved nothing. A Breaker below a trunk pays more for each log higher up, so without Treefeller
  a tree costs more than its logs are worth. For 5 logs an oak and 80 a giant spruce, with 50 FE a sapling, and 7 FE for each point of wear, 2 a log:

  | Farm | FE a log |
  |---|---|
  | Oak, a Breaker with an Iron Axe | 175 |
  | Oak, Treefeller on a Ferricore Axe (up to 64 logs) | 34 |
  | Giant spruce, Treefeller on a Blazegold Axe (up to 128) | 17 |
  | Condensed | 64 |

  The breaking is measured in a GameTest, and the rest worked out. Bone meal adds about 220 FE a tree.
- Creosote: free from a Coke Oven, 250 mB a log in 15 seconds or 500 mB a coal in 20. The Centrifuge makes 3,600 mB from a compressed
  log for 1,280 FE in a second (`server_scripts/creosote.js`), about 360 FE a bucket.
- Those machines' prices are for the block in front, and each step along the axes away from it costs the base price again
  (cube-tweaks `Reach`): a place is 50 FE in front, 100 a step aside, 200 at 3 steps and 350 at 6. A Clicker pays for the
  nearest block a mob is in, at only 5 FE a step, a Sensor for the farthest block it scans, and a Swapper for each block by its distance from
  the swapper on its own side. Prices here that take a break, a place or a click assume the block in front.
- Oritech's Deep Drill: 25 FE a step and 2 steps an ore, so 50 FE an ore, a Block Breaker's price (Oritech's default
  is 20,480). A Rejuvenation and Filtered Nova Catalyst cycle, about 92,000 FE, gets roughly 60 iron or 5 diamonds
  from ordinary terrain, where a drill gets 1,830 ores for the same FE. With catalysts from turbofuel a cycle is about
  29,000 FE, or 580 ores' worth of drilling. At bedrock the same cycle gets about 25 platinum, counted over 256 chunks, so 3,700 FE each
  or 1,200, against 8,192 to condense one. Platinum has no drill node, to give catalysts that job. A drill makes at most one ore a tick, which one
  Cube just feeds with batteries. An Enderic Laser loses half, so an ore is 100 FE through one. `config/oritech-common.toml`.
- Oritech's particle accelerator: 1 FE per point of speed each time a particle passes a motor (`accelerationRFCost`,
  default 10), and each recipe's speed is 9 × the square root of Oritech's, rounded to 10
  (`server_scripts/accelerator_speeds.js`). A craft then costs about 20 × Oritech's speed in FE: 10,000 for a diamond
  (speed 500, now 200) up to 300,000 for a Nether Star (15,000, now 1,100), in line with Oritech's other machines
  (up to 250,000 a craft). Oritech's own speeds cost 625,000 to 562,000,000 FE.
  Each tick a particle loses 1/2,250 of its speed (cube-tweaks `particleSpeedLossDivisor`), so holding speed v
  takes about v² / 2,250 FE/t, and less than that never gets there. Recipes need at most about 270 FE/t (two
  particles at 550). The portal and black hole speeds are Oritech's, so they're what needs a big battery: a nether
  portal (two particles at 2,500) about 5,600 FE/t, past a basic battery; an end portal (two at 5,000) about 22,000,
  past a bare Large Energy Storage; a black hole (one at 15,000) about 100,000, a Large Storage with most of its
  addons. Motors are each fed on their own, so many basic batteries spread around a ring could add up to as much.
- Oritech's Foundry: 16 FE/t (default 128), 1,280 FE for its 80-tick alloys, about 650 EMC of work. Its one of each
  then beats a crafting grid's four of each whenever the two ingredients are worth over about 220 EMC, which every
  alloy's are, so the Foundry beats the grid even from condensed metals, and condensing an alloy costs the grid's
  price. Railcraft's Blast Furnace makes steel cheaper still. At Oritech's 10,240 FE
  a craft, it lost to the grid for anything under about 1,700. `config/oritech-common.toml`.
  In a desert, badlands or savanna it runs twice as fast on an eighth of the FE a recipe (cube-tweaks), 160 FE a craft.
- Quenching a molten metal in the Industrial Chiller: 2 ticks, so 512 FE, or 64 in a cold biome, and 100 mB of
  creosote (`server_scripts/alloys.js`). A Foundry craft pours two, which make two ingots there and one on average in
  water. So the extra ingot costs 1,024 FE at a hub and 128 in the cold, less than another Foundry craft's FE before
  its ingredients: Foundry and Chiller at a hub make an alloy for 1,152 FE an ingot, against 1,280 and twice the
  ingredients in water or crafting two into one (200 FE more in a Basic Auto Table). Any alloy pays for the Chiller
  anywhere.
- Just Dire Things' abilities on powered tools: Just Dire Things' prices (50 FE a block for area mining), except Flight
  at 10 FE/t and Elytra at 100 FE/s, `cube_tweaks-abilities-server.toml`.
- Oritech's Jetpack and Boosted Elytra: 5 FE/t thrusting (default 128), holding 10,000 FE (default 100,000), a
  tenth of The Cube and half of creative flight, as they come before the Nether. `config/oritech-startup.toml`.
- Wear on powered tools and armor: 10 FE a point (`poweredFePerWear`; Just Dire Things charges 1), divided by Unbreaking's level and 1. A
  sword pays a point a hit, so in a Clicker a Celestigem or Eclipse Alloy Sword is 60 FE a hit, or 53 with Unbreaking III. Mining and
  abilities keep Just Dire Things' prices, which Unbreaking lowers by a tenth a level.
- Unpowered tools' Hammer, Ore Miner, Treefeller, Leaf Breaker, Lawnmower, Sky Sweeper, Smelter and Smoker: 2
  durability a block or item (`blockAbilityDurability`), about 13 FE at the Repair Talisman's rate, a quarter of the
  powered price. A perk of the unpowered tier. Lava Repair is off, since one lava source repaired a whole tool.
- Extended Crafting: Auto Tables 10 FE/t for 20 ticks × tier (200 to 800 FE a craft) plus 5 FE per item pulled.
  The rest of Extended Crafting is off.
  `config/extendedcrafting-common.toml`.
- Oritech's Industrial Chiller: 256 FE/t (default 32), taking up to 512 FE/t. In a cold biome it runs twice as fast
  on an eighth of the FE a recipe (cube-tweaks; Oritech's is half), so 64 FE/t: about one Cube, and Oritech's
  default price. A Luminessence from Liquid Glowstone costs 25,600 FE in a warm biome and 3,200 in a cold one.
  `config/oritech-common.toml`.
- Compressor and Decompressor (cube-tweaks): 5,360 and 6,400 FE for four levels at up to 40 FE/t, less for the shorter
  runs below level 4. `cube_tweaks-server.toml`; how they compare to tables is in `server_scripts/compress_machines.js`.
- Classic Pipes: each group of joined pipes is powered through any Quartz Pipe (cube-tweaks) joined to it, a
  solid quartz pipe that carries power, never items, and joins other Quartz Pipes, so a line of them powers every group
  it touches. The group pays from an FE buffer its Quartz Pipes share, which a Battery Box or The Cube fills, for the work its
  pipes make the server do, in thousandths of an FE: 6 a tick for each stack in a pipe, whether it's one item or a
  full stack; 200 for each bucket of fluid each pipe passes on; 5 per slot or tank checked, and a stack waiting for room pays only to check a full container's slots every 8 ticks; and 20 per networked pipe in the network each time one decides where an
  item goes or a request is worked out. An item waiting in a
  network with nowhere to go has it decided again once a second. A plain pipe takes 32 ticks to cross, about 0.19 FE. A stack sent
  40 plain pipes is about 7.7 FE, and 40 Golden Pipes about 0.65, so faster pipes and full stacks (Advanced Copper
  Pipes; Copper Pipes pull one item at a time) both save FE; a Copper Pipe idling on a 27-slot chest about 0.017 FE a tick.
  Nothing moves without FE. Jade shows the FE a Quartz Pipe's group holds and its FE/t over
  the last minute.
  `cube_tweaks-logistics-server.toml`.
- Soul Shards' cages: 400 FE a mob, about what a common mob's drops are worth, or 50 in its home dimension, a click's
  price, at twice the speed. That's 10 FE/t for a top cage at home and 40 away. `cube_tweaks-mobs-server.toml`; the
  `cube_tweaks:nether_mobs` and `end_mobs` tags set the homes.
- Mob farms: priced with a Clicker holding a Dark Matter Sword (95,579 EMC, 13 damage, and it never wears out). Before that, an Iron Sword with Smite II also takes two hits for a zombie. A click costs 50 FE
  for each mob it hits in front of it, and 5 FE more for each block away. A mob with 20 health takes two, so at home its kill is 150 FE with its spawn, and an
  Enderman's, which takes four, 250. With 25 FE to move each drop, against burning something and condensing the drop in bulk:

  | Drop | Farmed | Condensed |
  |---|---|---|
  | Blaze Powder, 1 a kill | 175 FE | 2,304 FE |
  | Ender Pearl, 1 in 2 kills | 525 FE | 3,072 FE |
  | Gunpowder, Bone, Rotten Flesh, 1 a kill | 175 FE | 1,152 FE |

  Rotten Flesh (ProjectE's 32), Bones (144) and Gunpowder (192) are raised to 384 so that farming them is worth it without Looting, and as
  worth it as the Nether's drops, since their farms come first. A cage at home makes
  0.02, 0.067, 0.1, 0.15 and 0.2 mobs a tick by tier (`config/soulshards/tiers.json`), so a tier 3 blaze cage makes powder
  faster than The Cube could condense it, about 0.022 a tick. These are worked out from average drops, not measured.
  The table assumes the mobs are herded against the block in front of the Clicker. Left where a cage scatters them, up to 4 blocks away,
  they average 3 blocks from a Clicker beside the cage, 5 from the room's edge and 7 from its corner. A step costs a hit 5 FE
  (`clickerFePerMobStep`), so a farm that doesn't herd at all still beats condensing, and herding saves another 15 to 30%:

  | Drop | Herded | 3 blocks | 5 blocks | 7 blocks | Condensed |
  |---|---|---|---|---|---|
  | Blaze Powder | 175 | 205 | 225 | 245 | 2,304 |
  | Ender Pearl | 525 | 645 | 725 | 805 | 3,072 |
  | Gunpowder, Bone, Rotten Flesh | 175 | 205 | 225 | 245 | 1,152 |

- Enchanted swords: each mob Sweeping Edge hits is 25 FE, half a click, wherever it is (`clickerFePerSweptMob`). Hits on mobs that are
  dying or were just hit are free, since they do nothing. For a Dark Matter Sword at home, herded:

  | Sword | A 20 health mob's kill, spawn included | A drop, at 1 a kill |
  |---|---|---|
  | No enchantments, or Sharpness V | 150 | 175 |
  | Its own enchantment at III (Smite for zombies) | 100 | 125 |
  | Sweeping Edge III, on a wave of 6 | 108 | 133 |
  | Both, with its own at IV | 79 | 104 |
  | Looting III, for a mob that drops 0 to 2 | 150 | 85 |
  | All three | 79 | 57 |

  A tier 5 cage makes 0.2 mobs a tick, so these take it from 30 FE/t to 16. An Enderman is 250 FE plain, 200 with Sharpness V, 150 with
  Downpour V and 100 with XI. Raising the click's price would make them worth more, but at 100 FE plain gunpowder would cost 275
  against 1,152 condensed, and farming should cost at most half before any of these. Worked out from damage and armor. Tests cover Smite III on zombies and
  what a sweep costs.
- The Soul Infuser: 250 FE a soul to tier 1 and twice as much each tier after, so 4,000 FE fills a shard to tier 1,
  68,000 to tier 3 and 580,000 to tier 5, at up to 100 FE/t. Nether mobs cost twice as much and End mobs four times. It
  takes 1 drop a soul to tier 1, then 4, 8, 16 and 32: 16, 144, 528, 1,552 and 4,624 drops in all. Shards combine from tier
  2, and with a blank at 14,330 EMC and 3 FE an EMC, a tier 5 zombie shard is about 435,000 FE from six tier 2 shards (864
  drops) or three tier 3 (1,584), and 915,000 filled in one go. `cube_tweaks-mobs-server.toml`.
- The Uncrafting Table: 20,000 FE a piece at up to 100 FE/t, and the Precision Uncrafter 5,000, whatever the piece is
  worth. Burning a piece and condensing its materials costs about 1.5 FE an EMC, so the table wins on pieces worth more
  than about 13,000 EMC. `cube_tweaks-mobs-server.toml`.
- The Enderic Laser on Budding Amethyst: 128 FE a random tick, and 20 of them a cluster with every side open, so 2,560 FE, and
  50 more for a Breaker with a pickaxe to break it into 4 shards. That's about 650 FE a shard before Fortune, against
  3,432 to condense one. A piglin's piece with amethyst has 1.9 shards on average, so uncrafting costs 10,700 FE a shard in
  the table and 2,700 in the Precision Uncrafter, before the kills. A third of their pieces have any in the first nethers,
  about one in 150 kills. A diamond and lapis make 2 with the Philosopher's Stone, which is about 800 FE each with its 32 iron from an
  extractor.
- Processing mob gear in the Pulverizer or Centrifuge: 20 ticks in place of 100 (`server_scripts/mob_gear.js`), 640 FE.
  At 3,200 almost no gear would be worth it.
- PackagedAuto: 1 FE a package in the Packager and again in the Unpackager, about what moving four stacks through a
  plain pipe costs. The packaging itself is free, and pipes bill a package for every stack in it (cube-tweaks), so
  packing items to move them saves nothing. A volume package counts as a stack for each bucket in it, rounded up.
- Railcraft's Item and Fluid Loaders: 1 FE a stack and 0.2 FE a bucket, for the whole trip (cube-tweaks). That's about five
  plain pipes, so rail is cheaper beyond that and its real cost is the track and the trains. Unloading is free, so an
  outpost without FE can take its next battery.
- Goo soil (Just Dire Things' hoes, Blazegold up) harvests and replants crops for free, like a Soul Cage's mobs: 48
  plots make about 11 wheat a minute. A Harvest Goddess Band on a pedestal over it spends 0.32 EMC and 0.48 FE a tick
  (ProjectFE) and makes about ten times that, so roughly 6 FE a wheat. A Breaker and Placer would pay 60, and
  condensing it is 288 (96 EMC, up from ProjectE's 24, so bulk hay isn't seconds of condensing). Crops are meant for the soil, after
  Blazegold.
- Building Gadgets 2: the base prices per block. Building, Copy-Paste (copying is free) and Cut-Paste (charged on
  paste) 50 FE, Destruction 50 FE, Exchanging 50 FE like the Swapper (Building Gadgets' default is 100).
  `config/buildinggadgets2-common.toml`.
- The Rangefinder Tuner (cube-tweaks): 500 FE/t for 20 minutes, 12M FE a tuning, and it starts over on any tick
  short of FE. Ten times The Cube's rate, so it takes a buffer of about 10.8M FE, about 3 hours of Cube output.
  `cube_tweaks-rangefinder-server.toml`.
- Energy Pipes (cube-tweaks): free for 2 blocks, then 25% lost for each block, along the shortest path to each machine, so
  nothing arrives past 5. The Enderic Laser delivers 64 FE of each 128 FE shot, and pays only for what its target had room for.
  The Atomic Forge gets all of it.
- Just A Battery: up to 1M FE (1,000 a level, 1,000 levels) and 1,000 FE/t (5 a trace width, 200 widths),
  `config/justabattery.json`. That's 20 times The Cube's rate, but a tenth of a bare Large Energy Storage's 10k FE/t,
  so delivering power fast takes Oritech's storage and its addons. Transfer rates don't limit ProjectFE: it draws a
  payment from each battery in as many calls as it takes, so a table on a battery can buy anything the battery holds
  the FE for. Gold widens a battery's trace and copper narrows it again (cube-tweaks), a nugget a width.
- ProjectE items that do an FE machine's job spend a third of its FE price in EMC, `config/cube_tweaks-emc-server.toml`:
  Destruction Catalyst 17 EMC a block, Swiftwolf's Rending Gale 3.3 EMC/t flying, Volcanite Amulet 17 EMC a lava
  block, Dark Matter Furnace 7 EMC/t, Red Matter Furnace 22 EMC/t. Change them with `fePerEmc`.

## Buffers

Only battery blocks and The Cube store FE: Just A Battery in a Battery Box (which takes no other item that holds FE, cube-tweaks),
Oritech's Large Energy Storage with its addons, and
Oritech's Schrödinger's Safe. The Cube holds 600,000 FE, 10 minutes of its output (`DESIGN.md`, Moving FE). Every other block holds two ticks of the most it can draw in one, so it runs only while
something feeds it, and a block that spends a whole job in one tick holds two jobs. A block that passes FE on holds two
ticks of a Cube's peak, 6,200 FE (the 1,000 FE/t it gives and every resonator burning, 100 + 400 + 1,600). cube-tweaks
`Buffers` holds the numbers. A Battery Box pushes up to 1,000 FE/t into each block beside it (a full battery's trace
width), so it keeps any block here running at full speed that draws no more than that. A Battery Box, The Cube and its
resonators split their FE evenly between the blocks beside them that still take FE, and full blocks get no share
(cube-tweaks `EvenSplit`). Players can set a Battery Box's sides to get FE first or last, and the most FE/t it gives.

| Block | Buffer | The most it draws in a tick | Set in |
|---|---|---|---|
| Just Dire Things' Tier 2 Placer, Clicker, Fluid Placer | 100, more with reach or Sweeping Edge | a use at the farthest block they reach, 50 FE in front, and 5 swept mobs | cube-tweaks, from `MachineCosts` and `Reach` |
| Just Dire Things' Tier 2 Breaker | 20, more with reach | the tick it finishes the farthest block it reaches in, 10 FE in front | cube-tweaks |
| Just Dire Things' Tier 2 Swapper | 200, more with its area | a swap of its whole area on both sides, 100 FE for one block | cube-tweaks |
| Just Dire Things' Tier 2 Dropper, Sensor | 50, 20, more with reach | a use, 25 or 10 FE in front | cube-tweaks |
| Tiered Furnaces with a Peltier Element | 2 (Base furnace) to 100 (Netherite blast furnace) | 1 FE/t × the tier's speed, twice that in a blast furnace, smoker or kiln | cube-tweaks |
| Extended Crafting's Auto Tables | 30 | 10 FE crafting and 5 FE pulling an item in | cube-tweaks |
| Soul Cages | two waves of their mob | a wave, up to 300 FE at home or 2,400 away | cube-tweaks, following the shard |
| Uncrafting Table, Precision Uncrafter, Soul Infuser | 200 | 100 FE | cube-tweaks |
| Oritech's Energy Pipes | none | they pass FE straight on | cube-tweaks |
| Quartz Pipes, for a whole group | a second of what it last spent, at least 10 | its pipes' work | cube-tweaks |
| PackagedAuto's Packager and Fluid Package Filler | 2 | a package, 1 FE | `config/packagedauto-server.toml` |
| PackagedAuto's Unpackager | 18 | 9 packages, 1 FE each | `config/packagedauto-server.toml` |
| Compressor, Decompressor | 80 | 40 FE | cube-tweaks |
| Oritech's processing machines | 2 ticks of their FE/t with their addons; before their first recipe 32 (Foundry) to 512 (Chiller, Fragment Forge) | `energyPerTick` × efficiency ÷ speed | cube-tweaks; `config/oritech-common.toml` |
| Oritech's Atomic Forge | its recipe | the whole recipe at once, 1,024 FE a tick of it | Oritech sizes it itself |
| Oritech's Deep Drill | 50 | a step, 25 FE | `config/oritech-common.toml` |
| Oritech's Pump | 100 | a fluid block, 50 FE | cube-tweaks, from `MachineCosts` |
| Oritech's Enderic Laser | 256 with no addons | a shot, 128 FE ÷ its speed | cube-tweaks, following its addons |
| Oritech's Stabilized Enchanter | 1,024 | a step, 512 FE every 5 ticks | cube-tweaks |
| Oritech's Drone Port | 2 flights to its target | a flight, 1,024 + 50 × √distance FE | cube-tweaks, following its target |
| Oritech's Accelerator Motor | 30,000 | a pass at the black hole's speed, 15,000 | `config/oritech-common.toml` |
| Oritech's Cybernetic Augmentation Center | 1,000,000,000 | its dearest research, 500,000,000 FE at once | `config/oritech-common.toml` |
| Oritech's Addon Splicer | 100,000,000 | a splice, `addonShrinkerRF` at once | cube-tweaks |
| Oritech's Charger | 6,200 | it passes FE on | `config/oritech-common.toml` |
| The Cube | 600,000, 10 minutes of its output | it gives up to 1,000 | `startup_scripts/the_cube.js` |
| Resonators | 2 ticks of their output | | `startup_scripts/the_cube_harmonics.js` |
| The Rangefinder Tuner | 1,000 | 500 FE a tick of its 20-minute tuning | cube-tweaks |

The Accelerator Motor at portal and black hole speeds, the Augmentation Center and the Addon Splicer draw more than a
Battery Box gives, so they take Oritech's storage or the wait to fill. Other blocks can't drain the Motor, the
Augmentation Center or the Charger (cube-tweaks `MachineOnlyEnergy`). The Charger's `maxEnergyExtraction` is also how fast it
charges items, so it can't be 0. ProjectFE's blocks hold
only the pending job's price, and Oritech's Arcane Catalyst turns all its FE into soul capacity each tick. Oritech's
Capacitor addons still add to any machine's buffer.

## Goals

What each goal costs in FE, everything in it included, and how long that takes with all the FE a player makes by then.

| Goal | FE/t by then | Ordinary factory | Experienced player | Best factory | Condensed |
| --- | --- | --- | --- | --- | --- |
| Advanced Table | 50 | 3.9M, 1.1 h | 0.8M, 0.2 h | 0.5M, 0.1 h | 33.9M, 9.4 h |
| Dipoles | 50 | 2.3M, 0.6 h | 0.5M, 0.2 h | 0.4M, 0.1 h | 33.4M, 9.3 h |
| Elite Table | 150 | 50.5M, 4.7 h | 18.7M, 1.7 h | 10.8M, 1.0 h | 380M, 35.2 h |
| Quadrupoles | 150 | 27.0M, 2.5 h | 10.2M, 0.9 h | 6.8M, 0.6 h | 249M, 23.1 h |
| Ultimate Table | 500 | 184M, 5.1 h | 83.5M, 2.3 h | 43.1M, 1.2 h | 1245M, 34.6 h |
| Every harmonic | 500 | 239M, 6.7 h | 122M, 3.4 h | 69.6M, 1.9 h |  |
| The second Cube | 2,070 | 2983M, 20.0 h | 1185M, 7.9 h | 641M, 4.3 h |  |

- The crown should take a player who knows the pack 20 to 40 hours. A playtest took 8 to reach Blazegold, so the Advanced Table comes at
  about 10 to 12. The goals after it are about 8.5 hours of FE for that player and 19.5 for an ordinary factory, and nobody
  spends all of The Cube's FE on a goal, so they take about twice that to play.
- The ordinary factory is automated and nothing more: drills fed by lasers, mobs left where they spawn, an Iron Sword with Smite II,
  which takes four hits for anything that isn't undead, water for molten metal, Peltier Elements, and catalysts from the Advanced Table.
- The experienced player has every optimization below that comes early, and the best factory has them all.
- Optimizing has to save more time than it takes to build, or waiting is the better plan. An ordinary factory saves about 12 hours on the way to the
  crown with the early ones, and 16 with all of them.
- Someone can always wait instead. Condensing everything takes seven to fifteen times as long as an ordinary factory, so a night
  buys no goal outright.
- These hours are only FE. Goo is slow too: the Advanced Table takes about 7 hours of one block face, and the Elite and Ultimate
  21 and 80. Keep goo low in the goals, since more of it only means placing more.
- Worked out from every recipe on a running server, not played.

What there is to build in the meantime, and the hours each saves an ordinary factory by itself:

| Optimization | After | Advanced Table | Dipoles | Elite Table | Quadrupoles | Ultimate Table | Every harmonic | The second Cube |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Batteries at the drills | Early |  |  | 0.2 | 0.2 | 0.1 | 0.1 | 0.2 |
| Herding mobs | Early |  |  | 0.2 |  | 0.2 | 0.2 | 0.6 |
| The right sword for each farm | Early |  |  | 0.4 | 0.1 | 0.4 | 0.4 | 1.1 |
| Sweeping Edge | Early |  |  | 0.3 |  | 0.3 | 0.3 | 0.7 |
| Looting | Early | 0.1 |  | 0.6 | 0.1 | 0.7 | 0.6 | 1.7 |
| Fortune III on goo and amethyst | Early |  |  |  |  |  |  | 0.1 |
| Efficiency on Breakers | Early |  |  |  |  |  |  |  |
| Crops on goo soil | Early |  |  |  |  |  |  | 0.1 |
| Advanced Compacting Upgrades | Early |  |  | 0.3 | 0.1 | 0.2 | 0.2 | 0.8 |
| Quenching in the Chiller | Early | 0.3 | 0.2 | 0.8 | 0.4 | 0.9 | 1.2 | 5.9 |
| The Foundry in a hot biome | Early | 0.4 | 0.2 | 0.5 | 0.6 | 0.4 | 0.5 | 2.2 |
| The Chiller in a cold biome | Early |  |  |  |  |  |  |  |
| Matter furnaces | Early | 0.2 | 0.1 | 0.3 | 0.4 | 0.2 | 0.2 | 0.4 |
| Efficiency Addons | Advanced Table | 0.3 | 0.2 | 1.0 | 0.5 | 1.3 | 1.8 | 6.5 |
| Dark Matter Swords | Advanced Table |  |  | 0.4 | 0.1 | 0.5 | 0.5 | 1.1 |
| Catalysts from turbofuel | Advanced Table |  |  |  |  | 0.1 | 0.1 | 0.1 |
| Fortune past III | Advanced Table |  |  |  |  |  |  |  |
| An Orest | Elite Table | 0.1 |  | 0.3 | 0.3 | 0.3 | 0.2 | 0.5 |

- Fortune and Efficiency on Breakers save goo's time and not FE: Fortune III more than halves the goo a player needs. Crops cost little either
  way, so goo soil is worth its speed.
- A cold biome only helps once there's a Chiller, where it saves about as much as it costs to run: 448 FE a molten metal.
- Every optimization should save something on a goal that comes after it. One that doesn't isn't worth building, and the goals need more of
  what it makes.

`tools/progression` makes both tables, and shows what's in any item. When new content makes something cheaper, add it to
`optimizations.ts`, run it again and raise the second Cube. Leave the others alone.

## Derived EMC values

Recipes ProjectE can't read itself are mapped by cube-tweaks (its README, "EMC for every recipe"): an output is
worth its inputs plus its work, FE at 1 EMC per 2 FE and time at the Time Wand rate. A machine's recipe only prices
what no hand recipe makes first, so an item that crafts by hand is worth its hand price (see Decisions). Oritech's particle accelerator
counts the FE to bring two particles to the recipe's speed, about speed² / 4 FE. Compress's levels are nine of
the level below. That covers Oritech, Extended Crafting, Sophisticated and the rest.

The rest have no recipe ProjectE could read at all. Written as ProjectE conversions in
`kubejs/data/cube/pe_custom_conversions/cube.json`, with the base prices as fake items, so they follow their
inputs. A value is its inputs plus the base prices of the work, never rounded. It's one file because fake items are
shared only within the file that defines them.

### Goo

Goo turns a storage block into an ore that drops 3 to 4, so 7 per two ores. Each ore costs its source block, placing
it, breaking the ore, and the goo's wait. Goo dies half the times it makes an ore (`goo_death_chance`, default 0.1,
`config/justdirethings-server.toml`), so a goo line needs a farm beside it; two ores then also cost one item to revive it
(sugar, nether wart, chorus fruit or sculk, by tier) and a click.

| Item | Source | Wait | EMC each |
|---|---|---|---|
| Ferricore Ingot | Iron Block | 2 min | ~792 |
| Blazegold Ingot | Gold Block | 2 min | ~5,401 |
| Celestigem | Diamond Block | 4 min | ~21,339 |
| Eclipse Alloy Ingot | Netherite Block | 4 min | ~147,848, from Netherite's crafting recipe of 4 Gold and 4 Scrap |
| Coal T1 | Coal Block | 2 min | ~463 |
| Coal T2 | Coal Block T1 | 2 min | ~1,326 |
| Coal T3 | Coal Block T2 | 4 min | ~3,683 |
| Coal T4 | Coal Block T3 | 4 min | ~9,896 |

### Drops

A rare drop is worth the rest of its mob's drops per kill, over its chance without Looting, so Looting makes a farm
worth more.

| Item | From | EMC |
|---|---|---|
| Wither Skeleton Skull | 120 kills: 120 Bones and 40 Coal for 3 skulls | 17,066 |
| Resin Clump | two hits on a Creaking, for about 5 clumps that are each broken off a log | 35 |
| Goat Horn | 2 Wheat to breed a goat and 20 minutes to grow it, for 2 horns | 2,096 |
| Ore Sapling, Nether Ore Sapling | breaking 20 Ore Leaves, which drop one 1 time in 20 | 500 |
| Filtered Nova Catalyst | a Nova Catalyst; the sample blocks come back | its catalyst |

Solid Biofuel is worth a Packed Wheat, 384, the same as the flesh it burns from. The Assembler's recipe would price it at 6,489, and
Fire Aspect burns flesh into it, so a zombie farm would make EMC. Coal dust, at 1,649, burns from a quarter of skeletons a level.

### Mob gear and jewelry

What a kill's extra drops are worth, measured over 300 to 1,000 kills each. A common mob's plain drops are worth about 400.

- Overworld mobs drop every piece of gear they have, so how many have any sets the rate. In 10 kills, zombies and skeletons drop
  about 3 pieces of armor and tools, creepers and spiders 2 charms, and skeletons also 10 bows. Measured over
  400 kills each, and set in `server_scripts/mob_gear.js`. A bow gives string worth less than the FE to process it, so
  armor is what pays on a skeleton. A piece has about 23% of its durability left. ProjectE values it by that, so repairing it is
  worth about four times as much.
- Nether mobs drop jewelry 2 kills in 100, 3 from nether 4 and 5 from nether 7; ghasts three times as often and magma
  cubes, which split, a quarter. Looting III doubles those, a third for each level. Each metal is rarer the more its pieces are worth, so jewelry adds 40 to 130 EMC a kill
  in the first nethers and 750 to 1,300 in the deepest, and 1,000 to 3,500 for ghasts, all without Looting. The rates are in
  `server_scripts/nether_jewelry.js`; its copy of each metal's EMC needs updating when one changes a lot.
- Endermen and shulkers drop a color 1 kill in 4. A full set of 16 makes 63 pearls or shells, about four each.

### Rejuvenation Catalyst

| Item | From | EMC |
|---|---|---|
| Rejuvenation Catalyst | 9 TNT (1,924 each) and 16 Repair Talismans (2,226 each) in the Advanced Table | 52,932 |

Fixed, so work it out again if TNT or talismans change. Oritech's Centrifuge makes one from a talisman and 500 mB of
turbofuel, about 26,000 FE with everything it takes counted at 2 FE an EMC and no addons, against about 89,000 in the
table. cube-tweaks would price it by that recipe, since talismans can be made before TNT, and then condensing would
match the oil line.

### Crystals

| Item | From | EMC |
|---|---|---|
| Time Crystal | A Budding Time Crystal's cluster: about 22¾ minutes of growth (1 in 5 random ticks grows a bud a step, 4 steps a cluster) and breaking it, for 1 crystal | 4,575 |
| Amethyst Cluster | Budding Amethyst, grown and broken the same way | 4,575 |
| Amethyst Shard | A quarter of a cluster, in place of ProjectE's 32, so that the Enderic Laser grows them for less than a third of what condensing takes. Condensing clusters to break with Fortune makes EMC, 8.8 shards on average with Fortune III, and that's allowed | 1,144 |
| Fluxite | An Amethyst Cluster through Oritech's Enderic Laser, which spends 1,024 FE × hardness^0.5 to break a block: 1,254 FE for a cluster, 629 EMC with its 10 ticks | ~5,200 |

Priced so a player can buy crystals with the Cube's FE instead of running the farm: it's their call what to farm.

### Soul Shard

| Item | From | EMC |
|---|---|---|
| Soul Shard | 4 Obsidian (256), 4 Blocks of Quartz (4,096), a Glowstone block (1,536) and a Diamond (8,192), placed in a 3×3 (9 × 25) and right-clicked with the Diamond (25) | 14,330 |

### Railcraft's metals and coke

| Item | From | EMC |
|---|---|---|
| Tin Ingot | Raw Gold through Oritech's Pulverizer at 3 nuggets each: 9,600 FE without addons. The gold comes back as dust, so only the FE counts. Each now makes 6, so farming tin takes a third of the FE of condensing it | 4,797 |
| Zinc Ingot | 3 Raw Copper, the same way | 4,797 |
| Bronze and Brass Ingots | 4 Tin or Zinc and 4 Copper in a crafting grid, 19,700 (`server_scripts/alloys.js`) | 19,692 |
| Coal Coke | A Coal (128) and 20 seconds in a Coke Oven (66); the creosote it makes is left out | 194 |
| Steel Ingot | 4 Iron Ingots and 4 Coal Coke in a crafting grid. The Foundry (about 1,100) and Railcraft's Blast Furnace (about 430, 1/16 of a Block of Coal Coke and 400 ticks an ingot) make it cheaper | 1,800 |
| Block of Coal Coke | Nine Coal Coke, near a Block of Coal's 180 seconds in the oven (1,752) | 1,746 |

The metals are fixed on the `c:ingots` tags, rounded down to a multiple of 9 so nine nuggets cost exactly an ingot,
and the coke on `c:coal_coke` and `c:storage_blocks/coal_coke`.

### Fluids

Every bucket is an empty bucket and 1,000 mB of its fluid, and fluids made by a recipe follow from it
(cube-tweaks). The rest are in the same file:

| Fluid | From | EMC per 1,000 mB |
|---|---|---|
| Crude Oil | Pumped from an oil spring, which refills: one Pump's 50 FE | 25 |
| Creosote | Beside charcoal in a Coke Oven: 250 mB with a log over 15 seconds | ~328 |
| Railcraft's Steam | Oritech's steam, from its Refinery | Oritech's |

Just Dire Things' XP fluid stays without EMC, since the pack removes XP.

### Animals in buckets

Bred, with the 5 minutes a pair waits before breeding again; feeding and scooping are clicks.

| Item | From | EMC |
|---|---|---|
| Bucket of Axolotl | a Water Bucket, 2 Tropical Fish and 3 clicks | 1,971 |
| Bucket of Sulfur Cube | a killed cube, worth a common mob's drop, splits into two small ones that are each scooped into a Bucket | 985 |
| Bucket of Tadpole | 7 Water Buckets, 4 Slimeballs and 11 clicks, for the 7 tadpoles two breedings make | 1,111 |

### Fixed values

| Item | Why | EMC |
|---|---|---|
| Stone, Smooth Stone, Cobblestone, Stone Brick and End Stone Brick Slabs, Glass and Pink Stained Glass Panes | A fraction of a 1 EMC block, which ProjectE rounds to nothing. Set after it maps recipes, so nothing made from them changes | 1 |
| Quarried and Abyssal Stone | Railcraft's stones, found in forests and under deep oceans, priced like Andesite. Their bricks and pavers follow | 16 |
| Sulfur, Cinnabar | Sulfur Caves' stones, priced like Andesite. Four Sulfur Spikes make a Sulfur | 16 |
| Vanilla Backport's plants | The vanilla plants like them: Pale Moss as Moss, flowers as a Dandelion, the Shelf Mushroom as a mushroom, dry grass and bushes as grass | 1 to 32 |
| Copper, Iron, Golden and Diamond Nautilus Armor, Copper Horse Armor | The same metal's Horse Armor, and copper half of iron | 1,024, 2,048, 16,384, 65,536; 1,024 |
| Tears, Lava Chicken and Bounce discs | The older discs | 2,048 |
| Banana | From jungle leaves, priced like an Apple | 128 |
| Ruby, Sapphire, Topaz, Moonstone, Peridot, Onyx, Garnet | ProjectE's value for ruby, sapphire and peridot, given to all seven | 2,048 |
| Blast Charm, Silk Charm | The 4 gunpowder or 16 wool a repaired one gives | 1,536, 768 |
| Wooden Tie | A third of a bucket of a Coke Oven's creosote and a slab, or the Centrifuge's cheaper creosote would lower it | 369 |
| Ring, Necklace | Each piece is worth the metal and gems its pattern takes (cube-tweaks). The bare items have 1 so ProjectE asks | 1 |

### Ores and processing

An ore is worth what it drops on average without Fortune, and a raw ore, clump or gem the ingot it ends up as. Fortune
and Oritech's processing get more out of each, so condensing ores to process gains EMC, for the FE of condensing,
processing and burning. That's fine: the FE rate balances it. ProjectE's own mappers set ores and raw ores to 0, so
they're off in `config/ProjectE/mapping.toml`.

| Item | From | EMC |
|---|---|---|
| Copper, Lapis and Redstone Ore | 3.5 Raw Copper, 6.5 Lapis, 4.5 Redstone | 448, 5,616, 288 |
| Goo's ores | 3.5 of their item | 1,620 (Coal T1) to 516,964 (Eclipse Alloy) |
| Raw Uranium | A Diamond, twice platinum | 8,192 |
| Mineral Slurry | 4 Quartz, which a Refinery makes from 1,000 mB | 1,024 per 1,000 mB |

### Buds, loot and one-offs

| Item | From | EMC |
|---|---|---|
| Amethyst and Time Crystal buds | Their share of a cluster's growth, and breaking them | 1,165, 2,305, 3,435 |
| Time Crystal Cluster | A Time Crystal | 4,575 |
| Budding Time Crystal, Tainted Refinery | The Budding Amethyst or Refinery they're made from in the world; neither drops itself | 41,440, 34,379 |
| Mushroom blocks and stems, Gilded Blackstone | About their average drops | 10, 83 |
| Bee Nest, Seasons Crowbar, Template and Redprint | A Beehive, a Steel Crowbar, Paper | 96, 5,464, 32 |
| Ominous Bottle, Trial Key, Ominous Trial Key, Dragon Head | How rare they are | 1,024, 2,048, 8,192, 8,192 |
| Heart of the Machine | The Addon Splicer's 50M FE, without the addons in it | 25,000,000 |

### Without EMC

- The Cube, harmonics, and the Octupole Resonator, which is made from one. Resonators burn harmonics for FE.
- The Black Hole, so it has to be made in a particle accelerator.
- The End's colors: ender pearls and shulker boxes in 16 of them (`server_scripts/end_colors.js`). A set is worth about
  four times its pearls, so condensing the rare colors would skip balancing them, and make EMC.
- Items a player can't get, which JEI hides (`startup_scripts/unobtainable.js`).
- Empty potions and packages; potions have a value by their effect, and packages none.

Everything else has a value. `server_scripts/dump_missing_emc.js` logs anything that doesn't at each login.

## Deliberately free or unpriced

- ProjectE's matter tools keep their free area abilities: the reward for making them. Likewise the Ring of Arcana's
  flight.
- Nova catalysts are the bulk quarry tool, paid for in what they're made of.
- Obsidian crafts from a lava bucket and a water bucket (`data/cube/recipe/obsidian_from_buckets.json`), so the
  first condenser doesn't need a diamond pickaxe. Lava limits it, and obsidian keeps ProjectE's 64 EMC. Oritech's
  Industrial Chiller is the FE-priced upgrade, at 2 obsidian per lava.
- A water bucket crafts from a bucket and ice (`data/cube/recipe/water_bucket_from_ice.json`), as ice melts. It
  stays a bucket plus water in EMC.

## Removed for doing an FE job for free

Kept in `startup_scripts/no_duplicates.js`, each with its reason: the Tier 1 Block Placer and Breaker, Simple Clicker,
Simple Fluid Placer and Simple Swapper; Sophisticated's auto-smelting, auto-blasting, auto-smoking and pump upgrades;
Railcraft's Tunnel Bore, Feed Station and Crusher; and others replaced by a priced tool. FE sources outside The Cube,
Railcraft's steam engines and turbine among them, are in `startup_scripts/no_generators.js`, and FE transport,
Railcraft's charge network among it, in `startup_scripts/no_wireless_energy.js`. Railcraft's ores don't generate; its
tin and zinc come only as byproducts of Oritech's raw gold and copper processing (`data/oritech/recipe`), Oritech's
nickel stands in for its own, and the materials left with no source or use are in
`startup_scripts/railcraft_materials.js`. Its Coke Oven bakes coal by itself and its Blast Furnace burns only Coal
Coke (cube-tweaks), and its Rolling Machines are gone, their recipes in the Basic Table (`server_scripts/rolling.js`). Sophisticated's compacting and compression
upgrades stay, since they only reach Compress's level 1 (`server_scripts/compress_tiers.js`). Oritech's Flight
augment, free flight after 500M FE once, is gone (`server_scripts/flight.js`).

## Decisions

- **An item is worth what making it by hand costs.** ProjectE keeps the cheapest way to make each item, so a machine
  that makes it cheaper would set its EMC, and condensing would always beat the crafting grid. cube-tweaks leaves
  a machine's recipe out of the mapping when a hand recipe (crafting, stonecutting, smithing, Extended Crafting's
  tables, Compress) makes the item before any machine does, so the Foundry, the particle accelerator and
  Railcraft's Blast Furnace are cheaper than condensing: Steel is 1,800 from its 4 + 4 grid recipe, and Dark Matter
  its 2 + 2. Items only a machine makes, like Energite, Duratium and Processing Units, keep their machine's price. An
  EMC value above the real cost can't be farmed: burning pays 1.5 FE per EMC, and spending it another 1.5, more than the
  2 FE per EMC jobs cost.

- **Gates take bulk, not rare parts.** Tier 1 Goo, Ferricore and the Basic Auto Table stay cheap, as the
  tools to automate with. Past them, goo tiers, Oritech's machines and the tables take compressed blocks from several
  kinds of farm (ores, goo, mob drops), so a player can buy one with EMC but not comfortably all of them. Bought whole,
  the Assembler is about 1.0M EMC, the Foundry 1.2M, the Deep Drill 1.1M, Tier 2 Goo 0.7M, the Advanced Table 11M, the Elite
  127M and the Ultimate 415M. Tier 3 Goo is 53M, since its EMC is the hand price, and 81 Tier 2 Goo from the Assembler are about 2.3M FE. The Cube makes 3.6M FE an hour, and an EMC takes 3 FE. Amounts are in `INGREDIENTS.md`.

- **Sculk is worth an Ender Pearl**, 1,024, since either makes an Enderic Compound. At ProjectE's 16, Tier 4 Goo was 70,000 EMC more
  than Tier 3. Kills within 8 blocks of a Sculk Catalyst spread it, so any mob farm makes it. The Ultimate Table takes 2
  level-1 Eclipse Alloy blocks, about 24M EMC, so building Tier 4 Goo (about 3M past Tier 3) is cheaper than condensing them.

- **Parts are priced by hand too.** A cheaper recipe in an Extended Crafting table counts as a machine's when a crafting
  grid makes the same thing (cube-tweaks), so pipes keep their hand price. By hand, a Battery is about 49,000 EMC (the Assembler makes one for about 8,000 FE), a Battery Box
  87,000, an Iron Pipe 4,700, and Just Dire Things' Ferricore machines 31,000 to 39,000.

- **Silicon is priced so its line is worth building.** Quartz dust is set to 3,000 EMC, which makes silicon 2,000. Condensing a
  silicon costs about 6,000 FE, pulverizing loose quartz about 2,500, and pulverizing quartz blocks, which give 4 dust for the
  FE of one, about 900. At the recipe's own price, 440 EMC, condensing it was as cheap as the best line.

- **Every wait pays the Time Wand rate**, including passive ones that scale by building more, like goo and budding
  crystals.
