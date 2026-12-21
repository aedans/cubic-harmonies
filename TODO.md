# TODO

- Cut creative flight down to one source: keep Just Dire Things' Flight (Eclipse Alloy Chestplate, 10 FE a tick).
  - Remove flight from Swiftwolf's Rending Gale (5 EMC a tick) and the Ring of Arcana (free in ProjectE), keeping both
    items, since the Gale is in the Arcana and Gem Boots recipes, and their other powers. A mixin in ultracube-tweaks,
    plus updated tooltips.
  - Decide Oritech's: the Flight augment (500M FE once, then free), and the Jetpack, Exo Jetpack and Boosted Elytras
    (FE or turbofuel). The Exo Jetpack and Boosted Exo Elytra also charge the wearer's other FE items, like the removed
    Exo Chestplate; their recipes take an Advanced Battery in its place for now.
  - Gliding (vanilla and JDT Elytra) stays.

## Time Fluid for The Cube

An idea for later. The Cube is tagged off the Time Wand for now (`justdirethings:tick_speed_deny`).

- The Cube could burn Time Fluid from its own tank to run extra ticks, up to 8 per game tick, at a fixed rate in mB per
  extra tick, shown on its tooltip and readout. That would remove the wand's tricks: restarting at 2× every 600 ticks
  gets about 3M FE out of a crystal, and anything past 8× is wasted. Harmonics would stack, since they run on the
  Cube's FE ticks.
- The burn rate and the Time Crystal's EMC have to be chosen together. The rate sets how many budding blocks keep the
  Cube at full speed. The EMC, divided by the FE a crystal yields, sets how much of the gain buying crystals costs
  instead of farming them.
  - Example: 16 fully exposed budding blocks for full speed is about 0.07 mB per extra tick, so a crystal yields about
    13,700 extra ticks (685k FE). For buying crystals to cost half the gain, a crystal would be about 171,000 EMC.
- The Time Crystal's cost-based EMC (4,575, `PRICING.md`) is far below any of these. A crystal skips about as much time
  as it took to grow, so pricing growth at the Time Wand rate gives a sensible number only while crystals don't
  fuel The Cube. If they do again, price the crystal by what it yields and note the exception in `PRICING.md`.

## Cube harmonics

The dipole and quadrupole layers work (kubejs the_cube_harmonics*.js), but aren't finished.

- Recipes for the Dipole Coil, Quadrupole Coil, Harmonic Resonator and Quadrupole Resonator; for now they only come
  from /give. Their cost is part of each tier's difficulty.
- Real textures for the coils, the resonators (amethyst and budding amethyst for now) and the harmonic items, in place
  of the generated placeholders.
- Uses for X, Y and Z Monopoles beyond crafting X²−Y² and Z² Quadrupoles, and for Harmonic Noise, which has none.

## Rangefinders

The Rangefinders and Rangefinder Tuner work (ultracube-tweaks `rangefinder/`), but aren't finished. The Distant Shrine
is off for now, since the Orest already gives a rare structure to find: its structure and placeholder template are
kept, without a structure set or Rangefinder.

- Recipes for each Rangefinder (Orest, Nether Orest) and the Rangefinder Tuner; for now they only come from /give
  or creative. Nether Cubed's compressed obsidian would fit.
- If the Distant Shrine comes back: the real shrine build in place of the placeholder `distant_shrine.nbt` (a 5×5 crying obsidian floor, a lodestone
  and end rods), and something worth the trip inside it.
- Real textures for the Rangefinder (the recovery compass for now) and the Tuner (deepslate with a lodestone top).

## A reason for a huge Oritech battery

Basic batteries stop at 1,000 FE/t (`PRICING.md`), and one Large Energy Storage reaches 71k FE/t with 27 Capacitors
or 152k with Acceptors, on tier-7 cores. Stored harmonics hold energy better than any battery, but a resonator only
releases 100 to 400 FE/t, so the battery's job is delivering power fast, not holding it.

- The particle accelerator's portals and black holes now need it (`PRICING.md`): particles lose speed each tick,
  so their speeds take 5,600 to 100,000 FE/t.
- Maybe a pulse consumer like the Rangefinder Tuner, with one energy face, that needs far more FE/t than a basic
  battery or a bare Large Storage gives. It could make the second Cube.

## Make more useful

Items whose main use went with the generators. Give each a real use, or remove it.

- Uranium: raw, dust, gems and pellets were reactor fuel. Left: the Low-Yield Nuke, the HP Boost (ultimate) augment,
  the Giant augment (dust), and the particle accelerator turning dust into plutonium.
- Plutonium: dust and pellets were reactor fuel. Left: the Flight and Ultimate Armor augments, and the Nuke.
- Diesel and Turbofuel: fuel generator fuels. Diesel now only becomes Turbofuel, which only fuels the jetpacks (see
  flight above). Heavy Oil and Biofuel are fine; they also give Naphtha, Sulfuric Acid and Polymer Resin.
- Solid Biofuel: a bio generator fuel; its only other use is Raw Biopolymer, which Biomass also makes.
- Steam: nothing makes it without the Steam Boiler, and its only use is the Cooler making snow.
- Just Dire Things' Coal T1 to T4 and their refined fuels: generator fuels, now only furnace fuel.

## Lost with villagers

Villagers, illagers, raids, pillager outposts and woodland mansions are removed (kubejs no_villagers.js). These
had no other source, or no other renewable one.

- Totem of Undying: only Evokers dropped it, so there's no source left. Needs a recipe.
- Allay: only found caged in pillager outposts and woodland mansions, so it's gone. Decide whether it needs a way back
  (e.g. a craftable or summonable one), or drop it. Oritech's Dubious Container doesn't need it: it also takes
  Phantoms, and its tooltip now says so.
- Trial Explorer Map: only cartographers sold it. Explorer's Compass replaces it, but it finds every structure,
  including strongholds (skipping Eyes of Ender), ancient cities and end cities, for a cheap vanilla recipe. Balance
  it: blacklist structures in its config, give it a later-tier recipe, or both.
- Emeralds: now only from ore and loot (every village chest holds 1 to 4), and used only by beacons and as EMC.
  Give them a real use, or leave them as EMC fodder.

## Enchanting without XP

There's no XP (No Experience), so Mending does nothing and the enchanting table and anvils are removed. Oritech's
Enchanter, which spends souls, is the only way to enchant, and it comes late.

- Craftable enchanted books for the enchantments that matter early, like Fortune, Silk Touch and Efficiency, maybe
  in an Extended Crafting table, priced in EMC. Anvils need levels, so books go on through Oritech's Arcane Catalyst,
  which applies books for souls. If that's too late too, make applying a book free some other way.
- Budding Amethyst lost its EMC with Cognition's Molecular Metamorpher. Oritech's Assembler still makes it (two
  amethyst, an Enderic Compound and an Overcharged Crystal), but ProjectE may not map that; check
  `dump_missing_emc.js` and price it there if not.

## Misc

- More uses for Oritech's Industrial Chiller (cooler).
- Rare Biomes (i.e. emerald cliffs, lapis caves) w/ their own locator; blacklist them in Nature's Compass
  - The Orest (ultracube-tweaks) is in, placed at most once per 4,096-chunk cell, with its own Orest Rangefinder. So is the
    Nether Orest, of huge ore fungi in every nether.
  - Orest regrowth is Ore Saplings: Ore Leaves drop them, and one grows a tree of the first ore below it, compressed
    included (Nether Ore Saplings grow huge fungi). Still to decide:
    - Real textures for Ore Leaves, Nether Ore Leaves and both saplings (spruce leaves, warped wart, dead bush and
      warped fungus for now).
    - Growth rate and pricing: a sapling grows in about 16 minutes like a vanilla one (bone meal speeds it) and has no EMC; a compressed
      ore below makes each tree 9^level richer.
- Biome/Structure farmer multiblocks (w/ higher tier catalysts)
