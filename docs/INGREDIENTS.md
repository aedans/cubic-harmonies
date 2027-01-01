# Ingredients

What each mod has to offer other mods' recipes: the crafting materials it makes, and what it takes to make them. The
point is to build key items (pipes, batteries, cages, loaders) from several mods at once, so the mods depend on
each other.

## Two materials each

A player who wants more of something should know what to automate for it. So anything players build many of takes bulk
of a couple of materials, and different ones from the next thing. Only the Advanced, Elite and Ultimate Tables and the
harmonics mix everything in their tier. Count the farms behind a recipe, not its ingredients: a Motor is steel and
nickel, and the Philosopher's Stone makes iron, gold, diamonds and emeralds from each other, so those four are one farm.

| For more | Automate |
| --- | --- |
| Batteries | nickel, zinc |
| Battery Boxes | copper, tin |
| Energy Pipes | copper, redstone |
| Networked pipes (in a Basic Auto Table) | silicon, and a honeycomb to find or condense |
| Request Pipes | networked pipes, ender pearls |
| Basic Auto Tables | wood (Wooden Ties), redstone |
| Deep Drills | wood (Wooden Ties), steel |
| Enderic Lasers, Budding Amethyst | amethyst, ender pearls |
| Foundries (in the Assembler) | Ferricore, steel |
| Centrifuges (in the Assembler) | steel, bronze |
| Assemblers (in the Assembler) | tin and zinc, Basic Auto Tables |
| Just Dire Things' machines (in the Assembler) | Ferricore |
| Soul Cages | soul sand, lapis |
| Precision Uncrafters | jewelry from every Nether mob farm (a block of each gem) |
| Efficiency Addons | crops (Biosteel), coal |
| Speed Addons | blaze powder |
| Energy Condenser Mk2 | obsidian, and one Red Matter |
| Orest Rangefinders (in an Elite Table) | raw iron, copper, gold and nickel from Deep Drills, raw platinum from catalysts |
| Nether Orest Rangefinders (in an Elite Table) | gold, quartz |
| Rangefinder Tuners | obsidian, nickel |

Rejuvenation Catalysts regrow anything worldgen places, and mob farms cover mob drops. The late gates also take what
neither gives: tin, zinc, steel, Wooden Ties, plastic, Biosteel and Fluxite.

## Which gate takes what

Each table takes every resource that arrives in its tier. This list is fixed: new content adds ways to make these, never
another row (`DESIGN.md`, Progression).

| Table | Resources it brings in |
| --- | --- |
| Advanced | iron and nickel (invar), copper and tin (bronze), Ferricore and ender pearls (Ender Ingots), rotten flesh, gunpowder, wood, amethyst (Fluxite), and a Processing Unit for plastic, coal, Blazegold and glowstone |
| Elite | zinc (brass), platinum, silicon, Blazegold, crops (Biosteel), plastic, glowstone (Luminessence), blaze powder, bones, soul sand, Dark Matter, and more of the Advanced Table's |
| Ultimate | Celestigem, Eclipse Alloy, Red Matter, sculk, oil (carbon sheets), Nether Stars, and more gunpowder, blaze powder, bronze, brass, platinum, silicon, Biosteel, plastic and Energite |

The second Cube takes all of them, and what each optional challenge makes: jewelry, shulker colors, an Orest's saplings.

Alloys are made from one of each metal in Oritech's Foundry, or from four of each in a crafting grid
(`server_scripts/alloys.js`), except Energite, Biosteel and Duratium, which only the Foundry makes. Their rows name the two
ingredients. The Foundry pours each alloy as two molten metal (`startup_scripts/molten_metals.js`). Dropped in water,
each has a 50% chance to become an ingot, and two craft with a water bucket into one; the Industrial Chiller always
makes one, in 100 mB of creosote.

## Hand, machine, bulk

Items with a machine recipe follow Oritech's pattern: a wasteful recipe by hand, a machine recipe that takes about a
quarter as much, and bulk amounts that grow with the tier. Tier 1 Goo, Ferricore, the Basic Auto Table and wooden pipes
are the tools to automate with, so they stay cheap. Anything past them can take compressed blocks: level 1 is 81 ingots
and level 2 is 729.

| Gate | Bulk by hand | Assembler |
| --- | --- | --- |
| Tier 2 Goo (`goo.js`) | level-2 Packed Primogel Goo (729 Tier 1 Goo, 1,458 rotten flesh), 4 blaze powder, 2 nether wart, 2 redstone | a Packed Primogel Goo (9), a block of each |
| Tier 3 Goo | level-1 Packed Blazebloom Goo (81 Tier 2 Goo), 4 ender pearls, 2 end stone, 2 dragon's breath | none, since it would skip the blazes |
| Tier 4 Goo | 4 level-3 sculk, 2 echo shards, 2 shriekers | one of each |
| Deep Drill (`oritech_machines.js`) | 4 level-2 Wooden Ties, a steel block, a Pulverizer | level-2 Wooden Ties, a steel block, a Pulverizer |
| Foundry | level-2 Ferricore and hay, 5 steel blocks, 2 electrum blocks | level-1 Ferricore, a steel block |
| Centrifuge | level-1 steel, level-1 bronze | a steel and a bronze block |
| Assembler | level-1 tin, zinc, nickel, Ferricore and redstone, 2 Basic Auto Tables | a tin and a zinc block, a Basic Auto Table |
| Budding Amethyst (`budding_amethyst.js`) | 4 Blocks of Ender Pearls, an amethyst block | one of each |
| Efficiency Addon (`efficiency_addon.js`) | 4 Biosteel Blocks, 4 carbon fibre | a Biosteel Block, a carbon fibre |
| Speed Addon (`speed_addon.js`) | 8 level-1 blaze powder, a Magnetic Coil | 2 level-1 blaze powder, a Magnetic Coil |
| Atomic Forge (Advanced Table) | level-1 electrum, 10 Processing Units, 4 Flux Gates, Duratium | an electrum block, a Flux Gate, Duratium |
| Advanced Table (`table_tiers.js`) | level-2 Ender Ingot, invar, rotten flesh and gunpowder, level-1 bronze and Wooden Tie, a Fluxite Block, a Processing Unit | |
| Elite Table | 2 level-3 rotten flesh, gunpowder and blaze powder, level-3 ender pearl, bone, nickel, Luminessence and soul sand, level-2 brass, bronze, Biosteel, plastic, silicon, electrum, Blazegold and Dark Matter, level-1 platinum, a Honeycomb Block | |
| Ultimate Table | level-4 gunpowder and blaze powder, level-3 plastic, silicon and sculk, 4 level-2 Biosteel and Celestigem, 3 level-2 brass, 2 level-2 bronze and platinum, 2 level-1 Eclipse Alloy and Energite, 2 Red Matter Blocks | |
| Machine Extender (`machine_extender.js`) | Adamant, 4 level-2 Machine Cores, 4 plating | |

Parts have a wider gap between the two, so a factory that uses many needs the machine:

| Part | By hand | Efficient |
| --- | --- | --- |
| Pipes, except wooden (`pipes.js`) | 1 | Basic Table: 8 from the same |
| Battery (`just_a_battery.js`) | a zinc block, 6 nickel | Assembler: a zinc, a nickel |
| Energy Pipe (`energy_pipe.js`) | 6 from 6 copper and 3 redstone | |
| Battery Box (`battery_box.js`) | 2 tin blocks, 6 copper, a repeater | Assembler: 2 tin, a copper, a repeater |
| Just Dire Things' machines (`jdt_machines.js`) | 4 Ferricore blocks and their parts | Assembler: a Ferricore and their parts |

Nothing before the Deep Drill takes bulk ore. The Foundry, about 1,900 iron, comes after it, and until then iron comes from skeletons' armor, about one a kill once it's repaired.

Blaze powder, ender pearls, rotten flesh, gunpowder, shulker shells, Wooden Ties, Tier 1 and 2 Goo and the seven gems of Iron's Gems 'n Jewelry have storage blocks of their own
(`storage_blocks.js`), so they compress too.

A wheat and a green dye make a slimeball (`slimeball.js`), so it doesn't take finding slimes before the Assembler makes them.

## Just Dire Things

Goo turns a block into raw ore over time (`goospread`), and the raw ore smelts into the material. Tier 1 Goo is
crafted from dirt, clay, sugar and rotten flesh.

| Item | Made from |
| --- | --- |
| Ferricore Ingot | Iron block on Tier 1 Goo |
| Upgrade Blank | 4 Ferricore |
| Blazegold Ingot | Gold block on Tier 2 Goo |
| Polymorphic Catalyst | Blazegold and nether wart |
| Celestigem | Diamond block on Tier 3 Goo |
| Eclipse Alloy Ingot | Netherite block on Tier 4 Goo |
| Time Crystal | Budding amethyst on goo, then grown |
| Coal T1 to T4 | Coal or charcoal block on goo, then each tier on the next goo |

Goo dies half the times it makes an ore, and takes one of its own ingredients to revive (sugar, nether wart, chorus
fruit or sculk at the cheapest), so a goo line needs that farm.

Hoes till goo soil, which grows crops faster the higher its tier. From Blazegold up it also harvests and replants them,
without FE. From Celestigem up, a hoe with the Drop Teleport upgrade binds the soil to an inventory for the harvest. A Harvest
Goddess Band on a Dark Matter Pedestal ripens crops on it faster still, for a little EMC and FE; on ordinary farmland it harvests without replanting.

## Oritech

Railcraft's Blast Furnace makes Oritech's steel too, without FE.

| Item | Made from |
| --- | --- |
| Nickel Ingot | Nickel ore, smelted |
| Quartz Dust | Pulverizer: 1 from a quartz, or 4 from a block of it for the same FE |
| Silicon | Raw Silicon (2 quartz dust and 2 sand for 3), smelted |
| Steel Ingot | Iron and Coal Coke; Railcraft's Blast Furnace: iron, with fuel |
| Electrum Ingot | Blazegold and Luminessence |
| Carbon Fibre Strands | Centrifuge: coal dust |
| Magnetic Coil | 3 steel, 6 nickel for 4; Assembler: steel, 2 nickel, copper for 6 |
| Motor | Assembler: steel, nickel, 2 Magnetic Coils |
| Plastic Sheet | Centrifuge: Polymer Resin or Raw Biopolymer, with water |
| Raw Biopolymer | Centrifuge, with water: a Hay Bale (9 wheat, `biopolymer.js`), or a Biomass Block |
| Biomass | Pulverizer: 16 from a Packed Wheat or a Hay Bale, 1 from any other crop, seed, food, kelp, moss and so on |
| Biosteel Ingot | Foundry: iron and Raw Biopolymer |
| Machine Plating | Assembler: 2 steel, copper, plastic |
| Processing Unit | Assembler: plastic, carbon fibre, electrum, redstone |
| Amethyst Cluster | Enderic Laser on Budding Amethyst |
| Fluxite | Enderic Laser on an amethyst cluster |
| Turbofuel | Centrifuge: a fluxite, in 1,000 mB of Diesel, which the Refinery makes from crude or heavy oil, or biofuel |
| Enderic Compound | Centrifuge: sculk; Pulverizer: ender pearls |
| Adamant Ingot | Celestigem and Energite |
| Energite Ingot | Nickel and fluxite |
| Flux Gate | Assembler: Processing Unit, 2 fluxite, platinum |
| Duratium Ingot | Eclipse Alloy and Red Matter; Atomic Forge: platinum and 2 Reinforced Carbon Sheets |

Gone: the Superconductor (`no_wireless_energy.js`). Recipes that used it take a Flux Gate instead.

## ProjectE and the Nova catalysts

| Item | Made from |
| --- | --- |
| Low Covalence Dust | 8 cobblestone and charcoal |
| Medium Covalence Dust | Iron and redstone |
| High Covalence Dust | Diamond or emerald and coal |
| 2 Amethyst Shards | A diamond and a lapis, with the Philosopher's Stone |
| Alchemical Coal, Mobius and Aeternalis Fuel | 4 of the fuel below, with the Philosopher's Stone |
| Iron Band | 8 iron and a lava bucket |
| Nova Catalyst | TNT and Mobius Fuel |
| Rejuvenation Catalyst (Cube Tweaks) | Advanced Table: 9 TNT inside 16 Repair Talismans; Centrifuge: a Repair Talisman, in 500 mB of Turbofuel |
| Dark Matter | 2 diamonds and 2 compressed coal blocks (Compress level 1); Foundry: one of each; particle accelerator: one of each, for 2 |
| Red Matter | 2 Dark Matter and 2 level-2 compressed Alchemical Coal Blocks; Foundry: one of each; particle accelerator: one of each, for 2 |
| Transmutation Tablet | A Transmutation Table, a Dark Matter and 7 stone |
| Swiftwolf's Rending Gale | Red Matter in place of Dark Matter |
| Philosopher's Stone | A diamond or emerald, 2 redstone and 2 of each Covalence Dust |
| Soul Stone, Interdiction Torch and Lantern | Luminessence in place of glowstone dust |
| Energy Condenser Mk2 | 7 level-2 obsidian and a Red Matter around the Mk1 |
| Energy Collector Mk1 | Luminessence Blocks in place of glowstone |
| Energy Collector and Relay Mk2, Mk3 | Level-1 and level-2 compressed Luminessence Blocks or obsidian (Compress), the tier below, Dark or Red Matter |

## Extended Crafting

| Item | Made from |
| --- | --- |
| Black Iron Ingot | Iron and black dye |
| Black Iron Slate | 2 Black Iron |
| Redstone Ingot | Ferricore and redstone |
| Ender Ingot | Ferricore and an ender pearl |
| Luminessence | 2 from 6 glowstone dust, 2 redstone and a gunpowder; Industrial Chiller: 100 mB Liquid Glowstone |
| Liquid Glowstone (KubeJS) | Centrifuge with a Fluid Addon, in as much water: 100 mB per glowstone dust, 400 mB per block, and (n + 1) x 400 mB per level-n compressed block |
| Basic to Elite Components | Slate, Luminessence, iron and so on |
| Basic Table | 7 Wooden Ties, a crafting table, an iron block |
| Basic Auto Table | The Basic Table, 4 Blocks of Wooden Ties and 4 redstone blocks; Assembler: one of each |
| Advanced, Elite and Ultimate Tables | The table below, in its grid: a Fluxite Block and Processing Units; Dark Matter, Flux Gates and Advanced Computing Engines; Red Matter, Nether Stars, Super AI Chips and Heisenberg Compensators (`table_tiers.js`) |
| Other Auto Tables and Auto Crafters | Their table or crafter, 4 Black Iron, 2 Redstone and 2 Ender Components (in place of Crystaltine); Assembler: one of each |

## Compress and Nether Cubed

Compressed blocks of almost anything. Level 1 is a crafting table, levels 2 to 5 take Extended Crafting's Basic to
Ultimate Tables, and 6 to 8 the Ultimate Table and cube-tweaks' Compressor (`compress_tiers.js`), which takes 9 Ultimate Auto Tables, 27 Red
Matter blocks and 27 netherite blocks (`compress_machines.js`). A compressed block is a
good ingredient for anything that should scale with tier, like "a level-k block of whatever the key item is made
of".

Nether Cubed's portals use compressed obsidian, so the deeper nethers are another way to show progress.

## Railcraft

Its ores don't generate. Tin and zinc only come from Oritech's raw gold and raw copper processing, and Oritech's nickel and
steel replace Railcraft's.

| Item | Made from |
| --- | --- |
| Coal Coke | Coke Oven: coal (makes creosote too, which quenches molten metal) |
| Wooden Tie | 3 from 3 wooden slabs and a bucket of creosote, which a Coke Oven makes from 4 logs or 2 coal, or a Centrifuge from about 2.5 logs (`creosote.js`) |
| Iron and Steel Plate | Basic Table: 4 from 4 ingots |
| Steel Nugget | 1 steel ingot for 9 |
| Invar Ingot | Iron and nickel |
| Bronze Ingot | Copper and tin |
| Brass Ingot | Copper and zinc |
| Bushing Gear | 4 brass or bronze; Basic Table: 4 from 4 plates |
| Iron and Steel Gear | 4 ingots around a Bushing Gear |
| Rails, Rebar, Track Parts | Basic Table: bronze, iron or steel |
| Signal, Receiver and Controller Circuits | Gold, lapis, redstone, slime, repeater, wool |

## Soul Shards

| Item | Made from |
| --- | --- |
| Vile Dust | 2 double compressed soul sand or soul soil by hand; Pulverizer or Fragmentor: one double compressed soul sand or soul soil (Compress), or more compressed for more dust |
| Corrupted Essence | 4 lapis and 2 obsidian; Centrifuge: one lapis in 250 mB of Polymorphic Fluid |
| Corrupted Ingot | Iron, 4 Vile Dust, 4 Corrupted Essence; Assembler: one of each |
| Soul Shard | Structure: 4 obsidian, 4 quartz blocks, glowstone and a diamond; Assembler: one of each |
| Other enchanted books (`enchanted_books.js`) | A book or the level below, and one block, compressed once more each level: quartz for Sharpness, lapis for Fortune, emerald for Looting |
| Soul Stealer book, I to V | A book or the level below, and 2, 2, 3, 4 or 5 Corrupted Ingots |
| Soul Infuser | A Soul Cage, 4 Corrupted Ingots, 2 motors, 2 compressed soul sand |

## Classic Pipes

Each base pipe is 2 blocks of its material around a Strengthened Glass (Railcraft), and makes 1, or 2 wooden ones. Extended
Crafting's Basic Table or Basic Auto Table makes 8 from the same. Classic Pipes' upgrade recipes stay, making 8 pipes of another kind from 8 pipes and a
part: fluid pipes take a honeycomb, and the other networked pipes their own part. One pipe and the whole part make 1. Strengthened Glass takes 6 glass, a
metal, a quartz and a water bucket for 6 by hand; the Basic Table makes 6 from 2 glass, the quartz and the metal.

| Item | Made from |
| --- | --- |
| Wooden Pipe | 2 planks of one wood, Strengthened Glass |
| Metal and gem pipes | 2 blocks of copper, iron, gold, lapis or diamond, Strengthened Glass |
| Routing Pipe | 4 silicon blocks, Strengthened Glass, a honeycomb |
| Provider, Stocking, Storage, Matching Pipes | 8 networked pipes and a copper ingot, lapis, a wooden chest or an iron ingot |
| Request Pipe | 8 networked pipes, an ender pearl |
| Pipe Slicer | An iron pipe, an ender pearl, 2 quartz, a stick |
| Recipe Pipe | A networked pipe, 2 Basic Auto Tables; Assembler: 2 from a networked pipe and a Basic Auto Table |
| Stock Sensor Pipe (cube-tweaks) | 8 networked pipes, a comparator |
| Quartz Pipe (cube-tweaks) | 2 blocks of quartz, Strengthened Glass |
| Full Charge Label (cube-tweaks) | A Tag Label, redstone, a copper ingot |
| Partial, Empty, Not Empty, Not Full Charge Labels (cube-tweaks) | The label before it: Full, Partial, Empty, Not Empty, Not Full, and round again |

## PackagedAuto

| Item | Made from |
| --- | --- |
| Packaging Component | 4 planks, 4 gold, an ender pearl; Assembler: one of each |
| Packager | A Packaging Component, a crafting table, a piston, 4 iron, 2 redstone; Assembler: one of each, no redstone |
| Unpackager | A Packaging Component, a wooden chest, an item pipe, 4 iron, 2 redstone; Assembler: one of each, no redstone |
| Package Recipe Holder | 2 from a Packaging Component, glowstone, glass, copper and redstone; Assembler: 4 from one of each, no redstone |

## Sophisticated

| Item | Made from |
| --- | --- |
| Backpack Upgrade Base | 4 string, 4 iron, leather |
| Chest | 8 planks, without the lever |
| Storage Upgrade Base | 4 iron, 5 planks |

## Iron's Gems 'n Jewelry

Its seven gems, ruby, sapphire, topaz, moonstone, peridot, onyx and garnet, have no ore. They come from
taking apart the jewelry Nether mobs drop (`nether_jewelry.js`). Only the Precision Uncrafter takes blocks of them.

| Item | Made from |
| --- | --- |
| Rings and necklaces | 4 to 8 of a metal and up to 4 gems, by pattern, at a Jewelcrafting Station |
| Artisan Scrolls, which teach a pattern | Paper and what the pattern is about (`jewelry_patterns.js`) |

## Consumers only

These export nothing useful, and they're the items to build from the tables above: Just A Battery, Battery Box,
the Quartz Pipe, Soul Shards' Soul Cage, Railcraft's loaders, and cube-tweaks' Rangefinders and Rangefinder Tuner
(`rangefinders.js`). cube-tweaks has no materials yet.
