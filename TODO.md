# TODO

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

The dipole, quadrupole and octupole layers work (kubejs the_cube_harmonics*.js), but aren't finished.

- Playtest the octupole rates: at full output ℓ = 1 has to make 1.625 monopoles per axis of its 2, so there's
  little slack. Whether crafting XYZ instead of building the corners ever pays should be checked too.
- Move the Quadrupole Resonator onto the shared buffered resonator in the_cube_harmonics.js (`buffered: true`,
  `createBufferedResonator`) and drop its copy from the_cube_harmonics_quadrupoles.js.
- Playtest the timing: dipoles (Advanced Table) should arrive once The Cube's FE starts limiting builds, and
  quadrupoles (Elite Table) before it becomes the fundamental limit, so players build faster sources instead of
  waiting. Octupoles (Ultimate Table) are the late-game step past that. Recipes are in table_tiers.js and
  the_cube_harmonics_*.js.
- Real textures for the coils, the resonators (amethyst and budding amethyst for now) and the harmonic items, in place
  of the generated placeholders.
- A use for Harmonic Noise, which has none.
- The Cube's recipe (the_cube_recipe.js) is a temporary endgame one around a Black Hole, which keeps it
  unpriceable in EMC. Replace it once the second Cube has a real place in progression.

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

## A use for the Paradox Machine

Just Dire Things' Paradox Machine is off for now (kubejs startup_scripts/no_duplicates.js). It restores ores and mobs from
a snapshot for 250,000 FE each, but Rejuvenation Catalysts already regrow ore, and a common mob is worth about 200 EMC.
Only Eclipse Alloy ore paid, at about 4× its cost. Before it comes back, it needs a use of its own:

- Idea: catalysts restore nature, and the machine restores structures. Swap `#c:ores` in the
  `justdirethings:paradox_allow` block tag for trial vaults, Dragon Heads and Gilded Blackstone. Vaults are the only one
  worth much.
  - Test whether a restored vault opens again for the same player, and whether an ominous one stays ominous. The machine
    saves only block states, so ominous vaults may need a mixin to keep their data.
  - Normal vault loot may not be worth 250,000 FE.
- Paradoxes would almost never appear: one spawns at 100 paradox energy and each restore adds 0.25, so 400 restores, or
  100M FE. Lower `paradox_energy_max` (`config/justdirethings-server.toml`) to about 5 for one every 20 restores.
- Add its price to `PRICING.md`, and a quest that says a Time Crystal collapses a paradox.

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
