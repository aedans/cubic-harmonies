# TODO

## Mob gear

It's built (`DESIGN.md`, `PRICING.md`). What's left:

- Play it. How often gear drops, the uncrafters' FE and the jewelry rates are worked out from EMC, not from playing.
- Oritech has no way to process jewelry of its own. The Precision Uncrafter, made with one of its Processing Units, is
  the later, cheaper step for now.
- Finished pieces could make something the other levels can't, like a full matching set or fully repaired diamond armor.
- Nothing takes Blocks of Shulker Shells, so a full set of shulker box colors only makes shells. Put them in a late
  recipe, like the Elite or Ultimate Table.

### Emeralds from jewelry

Emerald pieces used to have a chance to make emeralds when their wearer attacked. It's off, because it paid players to
stand and hit things. It could be an automation challenge: a Clicker that wears a piece from its own slot, which wears
out, so a line of emerald jewelry has to keep it supplied. That takes a mixin, since only players have Curios slots.

## Wolves instead of a Clicker

A themed way to run a mob farm: the Clicker runs on FE, and wolves run on meat. All of this is worked out, not tested.

- A Wolf Bowl in cube-tweaks that pipes fill with raw meat. Hurt wolves walk over and eat, and one meat heals a wolf fully,
  about 5 kills' worth. Feeding them with a Clicker costs 50 FE a click and breeds the ones at full health.
- Tamed wolves near a bowl hunt hostile mobs on their own, except creepers, ghasts and endermen. Vanilla ones only seek out skeletons.
- Their hits already count as a player's, so mob gear drops. Player-only drops like skulls need the owner online and in the
  same dimension.
- Fed wolves count as Looting I, through NeoForge's event for it, since vanilla reads Looting from the main hand. At home, for a
  mob that drops 0 to 2 of something and meat at 75 FE:

  | | Drops a mob | FE a drop |
  |---|---|---|
  | Clicker | 1 | 175 |
  | Clicker, Looting III | 2.5 | 85 |
  | Fed wolves | 1 | 90 |
  | Fed wolves, Looting I | 1.5 | 68 |

- Wolves should be cheaper a drop but need a meat farm, room and a pack (at least 6 for a tier 3 cage, 15 for tier 5). Clickers
  stay compact, hit every mob, and get more from each cage once they have Looting III.
- Build the bowl and hunting first, measure the damage wolves take per kill at a tier 3 cage, then set the rest. If wolves are
  too good early on, make a meat last fewer kills. Check that the Clicker's sword can take Looting.

## Other animals that do a machine's job

Ideas in the same spirit as the wolves, unpriced and untested. Each does one machine's job, runs on something farmed instead of
FE, and is slower or fussier. Watch the tick time, since each farm adds many mobs with AI.

- Allays collect items in place of pipes around a mob farm. Each picks up one kind of item and brings it to a note block, paid in
  amethyst or cookies, so mob gear gets sorted from bulk drops. It would give allays a way back (Lost with villagers, below),
  maybe as a craftable one.
- Bees grow crops, as an alternative to the Harvest Goddess Band. Pollination is free but slow, and flowers piped into a hive could
  speed it up. Honeycomb comes out too, for networked pipes and the Elite Table, which would give bees something to automate.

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

- A use for Harmonic Noise, which has none.
- The Cube's recipe (the_cube_recipe.js) is a temporary endgame one around a Black Hole, which keeps it
  unpriceable in EMC. Replace it once the second Cube has a real place in progression.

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
Enchanter, which spends souls, is the only way to make most enchantments, and it comes late.

- Craftable enchanted books for the enchantments that matter early, like Fortune, Silk Touch and Efficiency, maybe
  in an Extended Crafting table, priced in EMC. Soul Stealer's are done (`soul_shards.js`). Books go on gear in a
  crafting grid (cube-tweaks), but only up to the book's own level, so raising one still takes souls.
- Budding Amethyst lost its EMC with Cognition's Molecular Metamorpher. Oritech's Assembler still makes it (two
  amethyst, an Enderic Compound and an Overcharged Crystal), but ProjectE may not map that; check
  `dump_missing_emc.js` and price it there if not.
