# Design

What the pack is going for, and the decisions behind it. Prices are in `PRICING.md`, recipe amounts and materials in
`INGREDIENTS.md`, quest text in `QUESTS.md`, and unfinished ideas in `TODO.md`.

## Principles

- **One Cube.** The pack is about spending one Cube's FE well, in a factory the player designs. The Cube is the only FE
  source, and only its own harmonics add to it, so FE scarcity is the main balance lever. Anything that makes FE, moves
  it freely or skips an FE cost undercuts the pack. FE reaches machines only from an adjacent Cube, a battery or
  Oritech's Enderic Laser. A carried Cube powers the items in its player's inventory at the same 50 FE/t, holding 5,000
  FE so the Philosopher's Stone can pay for a mob randomize or a batch of world transmutations at once. It's still the
  one Cube, and carried it emits no harmonics.
- **Challenges, not scarcity.** The pack is already broken on purpose, so a challenge has to stay hard for a player
  with plenty of everything. Put the difficulty in what it asks for (structures, puzzles, systems that work together),
  never in waiting or in switching off conveniences. Ore saplings once refused bone meal, and it was only annoying.
- **Mods interlock.** Production should loop through several mods: Soul Shards and a Clicker make gunpowder, a
  Rejuvenation Catalyst regrows ore, a Breaker mines it, Oritech processes it. There should be several ways to do each
  thing, and production should scale.
- **Processing, not acquisition.** The challenge is in what happens to a material after it's collected. A material with
  no processing depth, like honeycomb, can be in recipes, since EMC covers small amounts, but never as a bulk
  requirement.
- **One tool per job.** When two mods overlap, keep the earlier tier's tool unless the later one is better balanced.
  Prefer lean mods over big kits that need trimming.
- **Costs are visible.** Every FE and EMC cost shows its amount in a tooltip, under Shift at least. A cost that depends
  on its target states the rule ("that block's EMC"). Write rates as "FE/t", don't repeat what the mod's tooltip
  already says, and match its style.

## Progression

The Cube makes 50 FE/t from the first minute, and nothing raises that before the Advanced Table. So progress is getting
more out of it: cheaper ways to make things, more farms, and more choice of what to spend FE on. Nothing is locked
behind a stage. The order below comes only from what things are made of, and the player picks the route through it.

1. **Getting started.** Vanilla tools, backpacks, ore boulders and mob farms. Soul Cages and the first Energy Condenser
   need only easy obsidian and the Nether at most, so both can come this early.
2. **The automation toolkit.** Tier 1 Goo and Ferricore, Just Dire Things' machines, the Pulverizer, pipes, batteries
   and the Basic Auto Table. The first few of each are cheap enough to craft by hand. A factory's worth takes a part gate
   (Recipes, below).
3. **Bulk.** The Deep Drill ends hand mining, and Tier 2 Goo, the Foundry, the Centrifuge and the Assembler take
   compressed blocks. The Assembler then makes more of them for about a quarter as much.
4. **The tables.** The Advanced, Elite and Ultimate Tables are the main gates, and each asks for everything its tier can
   automate. They open deeper compression, and so deeper nethers, and the coils for one degree of harmonics each. The
   Advanced Table arrives about when The Cube's FE starts limiting builds, and also makes Rejuvenation Catalysts.
5. **The second Cube.** It takes one of everything the pack's challenges make, around a Black Hole, and ends the FE
   limit. That's the win. The recipe is still a temporary one (`TODO.md`).

Each big step costs about four to seven times the last, up to the end: the Advanced, Elite and Ultimate Tables, the octupole
coils, then the second Cube, which costs about as much as the coils. Tier 4 Goo comes after the Advanced Table and is for the Ultimate.

Harmonics are the only way to raise The Cube's output, from 50 FE/t to about 2,000 with every degree, so each table
raises the budget for the next.

ProjectE runs alongside all of this and is core, never optional: a feature isn't justified by being "the non-ProjectE
route". The first condenser fills gaps early, and Dark and Red Matter are ingredients of the later tables.

When placing something new, ask what the player can realistically have by then, not which mod or dimension it's from.
The Nether is easy to reach early, and one machine can always run next to The Cube, so neither makes an item late.

## EMC

EMC lets the player choose what to farm and ties up loose ends in production. Its FE cost makes it impractical for major
automation.

An item is worth what making it by hand costs, not its cheapest route. Otherwise condensing would always beat the
crafting grid, and hand recipes would go dead once an item is learned. Efficient machines are the reward instead, so a
new machine route doesn't lower an item's EMC if a hand recipe exists. Overpricing can't be farmed; underpricing is the
real bug, because condensing then skips work. Extend `emc/GenericRecipeMapper` in ultracube-tweaks before writing values
by hand.

The Transmutation Tablet comes early, for one Dark Matter, because inventory space is short. FE is its limit: it pays
from what the player carries, all at once, and a carried Cube holds only 5,000 FE, so pricier items need a battery.

## Recipes

- **Individual tech takes a couple of materials**, different ones from the next thing, so a player can decide "I want
  more X, so I should automate Y and Z". When recipes ask for everything, automating the whole set unlocks lots of tech
  at once. Farmable materials with no use, as wood was, should get one.
- **Gates take everything in their tier.** Those are only the Advanced, Elite and Ultimate Tables and the harmonics.
- **Gates need automation.** Follow Oritech's pattern: a wasteful hand recipe, a machine recipe about four times cheaper,
  and bulk that grows with the tier. Pick compression levels rather than exact amounts, and mix sources (ore, goo, mob
  drops) in one gate. Don't strip EMC to force automation: it's meant to leave some choice of what to automate.
- **The tools to automate with stay cheap**: Tier 1 Goo, Ferricore, the Basic Auto Table and wooden pipes. Soul Cages and
  other mob farms stay early too.
- **Parts have gates of their own.** Pipes, batteries, Battery Boxes and Just Dire Things' machines cost about eight times as
  much by hand as in the machine that makes them (four times for some of the machines), so a few can be made by hand and
  a big factory needs the efficient recipe. Their EMC is the hand price, so players craft and stock them instead of condensing
  them when they run out.
- **Spread the part making out.** The Basic Auto Table makes pipes, and comes first. The Assembler makes batteries, boxes and
  machines, and the Foundry alloys. Those two are level, and neither needs the other, so a player picks which to have first.
- **Each kind of pipe has its own step.** Wooden pipes are cheap by hand, the others take the Basic Table, networked pipes a
  silicon line (quartz blocks from an Auto Table into a Pulverizer), and Recipe Pipes the Assembler.
- **Crafting on request comes after keeping stock.** Recipe Pipes are cheap only in the Assembler, so players first build
  lines that keep parts in stock, with an Auto Table and stocking pipes. It isn't a bulk gate, since autocrafting is how
  players get through those.
- **A gate costs at least 20 minutes of The Cube to buy with EMC**, so waiting for it is never quicker than building its
  farm. The Deep Drill is the exception, since it comes before bulk ore.
- **A gate's farm keeps paying off.** Something players build many of takes the same material afterwards: blaze powder goes
  into Tier 2 Goo and then Speed Addons, and tin and zinc into the Assembler and then batteries and boxes.
- **Farming should beat condensing** by about twice in FE for what gates take, counting the kills and the moving, not only
  the spawns (`PRICING.md`, Mob farms).
- **Custom machines are single blocks** in cube-tweaks. Modular Machinery is gone: only the Compressor and Decompressor used
  it, and a casing, its alloy and 23 buses each were a lot of mod for two machines that only Compress's blocks go through.
- **Foundries and Assemblers are half gates**: a broad bulk recipe by hand, and an Assembler copy from two materials,
  since players need several.
- **Ladders are the way down to the drills**, so they're fast: Iron Ladders' tiers take one Ferricore, Blazegold, Celestigem or
  Eclipse Alloy for eight, not the alloys furnaces and storage take, which would cost too much for a shaft. The Ferricore
  one is the big step, four times a vanilla ladder's speed going down, since that's when the Deep Drill comes. The mod's
  other ladders are removed as cheap ways around them.
- **Bulk ore isn't needed before the Deep Drill**, which comes right after Tier 1 Goo and the Pulverizer.
- **Rejuvenation Catalysts come after the drill and ore processing**, made in the Advanced Table from TNT and Repair
  Talismans. Late gates keep needing process farms (goo, tin, zinc, coke, creosote, crystals, oil), so the endgame
  improves farms instead of spamming catalysts.
- When a recipe goes over the stack limit of 9, scale everything per item by one factor so its ratios stay intact.

## Early resources

Every early bottleneck up to the first Energy Condenser has a route besides the vanilla one, about as easy as mining and
only meant to last until the condenser. That route shouldn't need the Nether or a diamond pickaxe.

- **Ore** comes from Oritech's resource node boulders on the surface. A player should never have to find more than one
  boulder of each ore, so size early costs to fit one boulder, then its node through the Deep Drill. If boulders are too
  rare, raise their placed features' frequency rather than adding another system.
- **Gold** matters most after the first diamond, since the Philosopher's Stone turns iron, gold, diamonds and emeralds
  into each other. A zombified piglin farm is an accepted early source of all of them.
- **Obsidian** crafts from a lava bucket and a water bucket. It isn't a machine because the Industrial Chiller is
  already the FE upgrade.
- **Glowstone** is what the Nether trip is for, so nothing up to the first condenser takes it: the Philosopher's Stone is
  Covalence Dust and redstone around a diamond. Ways to get glowstone early were tried and dropped: glow ink sacs were
  annoying, crafting it felt mechanical, and leaving redstone in sunlight wasn't convincing either.
- **Redstone** needs no route of its own, since it has surface boulders.
- **Honeycomb**, which the first networked pipes take, drops from a bee nest broken without Silk Touch: one, two from
  half full and three from full (`data/minecraft/loot_table/blocks/bee_nest.json`), so the first needs no shears or
  waiting. Nothing takes honeycomb in bulk, and the condenser makes the rest.

Rejuvenation Catalysts automate ore later. They restore worldgen features, never structures or block entities. Large Ore
Deposits and Advanced Finders were removed; a better scanner, such as Scannable, may come later.

## Moving items

Nothing moves between inventories without FE, except by cart. Pipes suit short runs and rail suits bulk over distance.
AE2 was rejected.

### Pipes

Classic Pipes replaced Pretty Pipes, whose autocrafting was janky. Patch it with ultracube-tweaks mixins (the `pipes`
package), and fork it only if the patches start fighting its design.

- Connected pipes form a group, powered by any Quartz Pipe touching it. Quartz Pipes carry power and never items, and
  join each other, so one line of them can power several groups. Fluid pipes form their own groups.
- A group's Quartz Pipes share one small FE buffer, about a second of what it spends however many there are, so a line
  is neither a battery nor an FE cable. Battery Boxes and The Cube fill it like a machine, so it gets its even share and
  a box's side priority works on it. Drawing straight from the box left pipes with whatever machines didn't take.
- The group pays for travel, extraction, routing, requests and crafts. Without FE it stops. Hoppers and machines may
  push into pipes, since the group pays. Billing individual payers per item was too complex.
- A group that runs dry restarts only once it has a second's spending stored, so a short supply runs it in bursts.
  Restarting at any FE stopped and started pipes every tick, and items flickered back and forth.
- Items are billed per stack in a pipe per tick, whatever the stack's size, because that's what costs lag. Faster pipes
  cost less and full stacks pay off. Fluid is billed per bucket per pipe.
- Base pipes are Strengthened Glass between two blocks of the pipe's material (`server_scripts/pipes.js`). Fluid,
  advanced, inverted and networked variants keep Classic Pipes' upgrade recipes.
- Items in plain pipes wait for room, as on Factorio's belts, and a line backs up to the Copper Pipe pulling it. They
  used to turn back from a full container, so even a chest feeding a furnace filled its pipes with items going round.
  Items keep a gap, so they never stack up, and a line of the slowest pipes carries about a stack every 8 ticks.
  Items go where the pipe takes them and never look ahead for room. A junction only sees its own branches, like a
  splitter: each fills with two waiting items, and the ones with space take turns, a whole stack
  at a time. Mixed items can block a line, which is
  what sorting pipes and networked pipes are for.
- Pipes should be nice to use before anything else. Items never drop out of them, unless one, or what it leads to, is
  broken, or a Request Pipe delivers them. Items in a network pass each other, so it never needs separate lines for each direction. A line into a
  network with nowhere for its items backs up, and a backed up line out of one counts as a full container.
- Items are never sent toward a Copper Pipe that only brings items in, so lines can join without one-way pipes.
- Rejected: Copper Pipes that check every container they lead to and pull only what fits, which is more complex and
  harder to see, and Sophisticated Storage's Hopper Upgrades on FE, which would be a second way to move items.
- Comparator control can't keep a set amount of an item, because it ignores items in transit. That takes networked pipes.
- Requests time out after 10 minutes without a delivery (Classic Pipes' 20), enough for three of the slowest crafts in
  a row. Longer crafts should be stocked in parts, which the Autocrafting quest says, so there's no screen for watching
  or cancelling requests.
- Charge Labels filter batteries by charge: Full, Partial, Empty, Not Empty and Not Full.
- The Flint Pipe is removed: it's a dispenser for only pipe FE.

### Redstone control

Redstone decides where FE goes, by stock and by need. It switches the Battery Box and not each machine, since a box
feeds nearly all of them. A machine beside The Cube needs a box between them to be switched.

- A redstone signal stops a Battery Box giving FE. It still charges. A comparator reads its charge.
- The Stock Sensor Pipe gives a signal while there's enough of an item, in the whole network or the container it faces.
  It has an amount to turn on at and a lower one to turn off below, so it doesn't flicker. A comparator reads how close
  the stock is to the first, for comparing two stocks. Counting is
  free: one container is no more than a comparator reads, and a network's pipes already paid to check theirs. Those stop
  checking without FE, so a sensor counting the network shouldn't switch off the box that powers it.
- A Battery Box fills sides set to go first before the rest, and sides set last get what's left. Everything else that
  gives FE, The Cube included, splits it evenly.
- A Battery Box can have a limit on the FE/t it gives, so a machine can be kept running on a little. It's one number for
  the whole box: a machine that needs its own can have its own box. It's in FE/t and not a share of the battery's trace
  width, so a better battery doesn't change it. Redstone strength doesn't set it, since a step on a full battery would be
  67 FE/t, more than The Cube makes, and any signal already stops the box.
- These are on the box's screen, with the battery. Before the limit there was no screen, and sneaking set a side's
  priority. Sneaking with an empty hand takes the battery again, as Battery Box had it.
- Analog Redstone Suite does logic on signal strength, so a box's charge can be compared to a set level, and an Analog
  Cell holds a signal between two levels. Its gates are free, since they only decide where FE goes. Resonant Gates
  carry redstone any distance, but never FE. Its Precise Dispenser is removed, like every dispenser.
- A redstone signal stops a Stocking Pipe stocking, a Provider Pipe offering its container, and a Matching Pipe taking
  what's sorted to it. A Storage Pipe does neither. Switching the box doesn't cover them: the pipes stocking a machine
  usually run on another box, so a stopped machine still took full batteries that were needed elsewhere when FE was
  short. Checking the signal is free, like the gates. A stopped pipe shows red bands, even without FE or a container, and
  Jade says it's stopped. The bands are drawn over Classic
  Pipes' textures, which are CC BY-NC-SA, rather than copying them.
- A Stock Sensor Pipe's signal doesn't stop the pipes beside it. It sits in the network among them, so it stopped the
  Provider Pipe it counted through as soon as it turned on.
- Rejected: a power switch block, since a row of them would be an FE cable.

### Packaging

PackagedAuto is how one machine makes many recipes. Packaging is free and only moving items costs FE, so nobody builds
jank to save FE: its machines charge 1 FE a package, about what the move costs, and pipes bill a package for every stack
inside it. Packagers and Unpackagers are easy to craft as soon as multi-slot machines arrive.

### Reasons to go far

A central hub should not be able to hold everything. Some machines have a home climate, where they run twice as fast on
an eighth of the FE: the Industrial Chiller in cold biomes, the Foundry in deserts, badlands and savannas. They work
anywhere, but FE is the limit, so bulk belongs at home. Hot and cold biomes rarely touch, and the nethers don't count as
hot, since a portal would put one beside any base.

- Going far is a bonus, never a requirement. The Foundry pours two molten metal a craft. Water cools it anywhere but
  loses half, so a craft makes one ingot on average, and the Chiller loses none, which doubles every alloy for less
  FE than the Foundry took, so it pays even at the hub. Two molten metal also craft with a water bucket into one
  ingot, the water's average without the luck, so an Auto Table automates the lossy route.
- Sites should trade both ways, with each other and not only with the hub: molten metal goes from the Foundry to the
  Chiller, and the Chiller's Luminessence into the Foundry's electrum.
- Bulk recipes do this, so trains keep running. A part needed a few times fits in a backpack.
- Discount FE, not time: a slow machine only means building more of them at the hub.
- Rejected: minimum distances between machines, which are only padding, and goods that spoil on the way, since
  timestamps break stacking.

### Rail

Railcraft Reborn and Sophisticated Storage in Motion carts are the long-haul tier. Loaders and unloaders use only their
own buffers, so pipes pay at both ends while carts travel free.

Railcraft's Worldspikes, both the blocks and the cart, are the pack's only dedicated chunkloaders, and they're free to
run. The cart loads the chunks around it as it moves, for trains crossing unloaded land. FTB Chunks is removed: Worldspikes
cover rail, and we don't want to encourage AFKing with a chunkloader. That also gives up land claims.

Railcraft's steam engines, charge network, Tunnel Bore, Feed Station and Crusher are removed. The Coke Oven and Blast
Furnace stay, run on fuel like a vanilla furnace. The Rolling Machines are gone too: Extended Crafting's Basic Table makes
rails, plates and rebar, so a Basic Auto Table can automate them.

Tin and zinc come only as byproducts of pulverizing raw gold and raw copper. They're on raw materials because ore drops
raw without Silk Touch, and tin is on gold so that bronze isn't copper and copper. Getting them from the condenser was
rejected. Oritech's machines have few output slots (Pulverizer 2, Centrifuge 2, Fragment Forge 3), which limits
byproducts per recipe.

## Machine reach

Just Dire Things' machines pay their price again for each block they reach past the one in front of them (`PRICING.md`,
Machines and abilities). A big area is the easy way to start, and a packed build, with a machine and power at every face,
is the efficient one. Without it, one Breaker with an 11-wide box did the work of a whole layout, and one beside The Cube
could work through walls a dozen blocks away, which was close to wireless FE.

- The build to aim for is a goo block with a Breaker and a Placer on each side and a Clicker on top. No Battery Box touches
  them all, so placing the boxes is part of the puzzle. Machines don't pass FE to each other, since that would be a cable.
- Distance counts in steps along the axes, and the price is linear. Squared, mining a patch of regrown ore with one
  Breaker would cost about 2,000 FE a block, which is as good as a ban.
- A Clicker's hits on mobs cost only a tenth as much for distance. Mobs wander where blocks don't, and a farm that doesn't
  herd them should still beat condensing. Herding is a bonus.
- Rejected: a hard limit on area or offset, which takes the convenience away instead of pricing it.

## Cube harmonics

The Cube emits harmonics by degree ℓ. Degree 0 is direct FE out of every face. Making it an item would undo the
adjacency rule, make the first power harder and flood pipes. Higher degrees are bonus items on top, from symmetric coil
structures, burned in resonators. New degrees need bigger structures and more combining, never extra FE out of a face.

- ℓ=0 is easy, ℓ=1 medium (route three axis streams into a resonator), ℓ=2 hard. Each degree pays about four times the
  last.
- ℓ=3's coils sit at the 8 corners and make XYZ. The other six are crafted from a monopole and the axial quadrupoles, in
  the ratios of the normalized basis (Y's go like X's). Its difficulty is the monopole economy across all three layers.

  | Octupole | Monopole of | X²−Y² | Z² |
  | --- | --- | --- | --- |
  | X³ | X | 3 | 1 |
  | X(Y²−Z²) | X | 1 | 3 |
  | Z³ | Z | | 4 |
  | Z(X²−Y²) | Z | 4 | |

  XYZ also crafts from a monopole and the plane quadrupole perpendicular to it.
- Recipes are mathematically accurate under the cube's symmetry group, and fussy is welcome. Dropping signs is the one
  simplification: on quadrupoles they only added items, not difficulty.
- Harmonics don't decay, since timestamps would break stacking. Being items is fine, because batteries can move power
  anyway.
- Coil and resonator recipes belong to the table tiers (`server_scripts/table_tiers.js`).
- Looking at The Cube, a coil or a resonator shows what it's doing, through Jade.

## Mob gear

Mobs drop gear, and players choose how far to process it, as with ore. Plain drops still pay, so all of it is optional,
and gates take bulk drops, never gear. The number and variety of unstackable items is the challenge, and each dimension
asks for a different kind of automation, like goo's tiers.

- **Overworld: repair, then process** (`server_scripts/mob_gear.js`). Worn gear gives scraps, and repaired gear
  everything it was made of. It's mostly things that aren't ore, since ore has its own automation. Repair Talismans mend
  for free.
- **Nether: uncraft what's worth it** (`nether_jewelry.js`). The Uncrafting Table takes the same FE for any piece, so
  players sort by material or quality. It takes only vanilla gear and jewelry, since taking apart anything the Assembler
  makes cheaply would be free materials. Each mob has its own metals and gems, and the Precision Uncrafter takes a block
  of every gem, so it needs every farm.
- **Nothing needs a geode.** Piglins' jewelry has the amethyst for the first Enderic Laser, and one shard is enough for the
  condenser to copy. Budding Amethyst crafts from amethyst and ender pearls (`budding_amethyst.js`). Uncrafting is only for
  the first amethyst: the laser grows it for a quarter of what the Precision Uncrafter takes (`PRICING.md`).
- **End: balance 16 colors** (`end_colors.js`). A full set makes about four times as much. The world's seed sets how
  often each color drops, so no guide can give the ratio. Changing a color loses half and takes FE, so dyeing and
  washing shulker boxes are gone and colors have no EMC, the one exception to giving everything a value.
- Gear comes from what a mob holds as it spawns (cube-tweaks), so wild and caged mobs are the same. Only kills by a
  player or a Clicker drop it.
- The Cube gives no light. It powers what it touches, and lit up a cage beside it enough to stop every monster.
- Soul Cages take FE like a machine with a home climate: an eighth of it, at twice the speed, in the mob's own
  dimension. Every nether counts as the Nether. Going far stays a bonus.
- The Soul Infuser makes shards from a mob's own drops and FE. Each tier takes many more drops, about 10 minutes of the
  cage before it and 25 for tier 5, so a farm's output grows it. Every mob has a drop of its own there, and
  rarer ones count as several (`soul_shards.js`). Combining shards is cheaper than filling one, for more blanks and handling, but starts at tier 2: sixteen tier 1 shards
  would skip almost all the drops.
- Copper Pipes can leave what's in their filter, so one can empty a repair chest of what's finished.
- No enchanted gear: enchanting is the player's to do (below), and drops would skip it.

## Enchanting

- **Books craft up to each enchantment's usual highest level** (`server_scripts/enchanted_books.js`), each from the level below and
  something that suits it, and go on gear in a crafting grid. Levels past that take souls, which is what Oritech's Enchanter and
  Arcane Catalyst are for. The Enchanter has no highest level (cube-tweaks), but needs another catalyst around it for each one.
- **An enchantment should save FE or change what a farm makes.** A Clicker pays by the hit, so damage matters when it takes a hit off
  a kill, and nothing in between does.
- **Each farm wants its own sword.** Smite, Bane of Arthropods and the pack's Frostbite (the Nether), Downpour (the End) and Rounding
  (creepers and slimes) add 2.5 damage a level against their mobs, and only one goes on a sword. At level III they save a hit that Sharpness needs XIV for.
- **Sweeping Edge rewards herding.** It hits up to 5 more mobs beside the one clicked, for half a click each. Free, it would make
  every other damage enchantment pointless, since hits would cost almost nothing beside the spawns.
- **Fire Aspect does a machine's job on the kill** (`fire_aspect.js`), so a sword picks what a farm makes. Besides cooking meat, bones
  burn into coal dust for carbon fibre, more often with each level, and flesh into solid biofuel, a second way to plastic.
- **Efficiency saves a Breaker FE**, since it pays by how long a block takes, and **Unbreaking saves it on powered gear**, which pays
  FE for wear wherever it's used: hits, armor taking damage and tools in machines.
- **Dark Matter tools come after Tier 3 Goo**, taking Celestigems (`matter_tools.js`). They never wear out, so any earlier the tools
  before them, and Unbreaking, had no use.
- Every enchantment has a description (Enchantment Descriptions), which says so where the pack changes what it does.
- Matter tools and armor take enchantments like anything else, except Unbreaking, since they never wear out.

## Jewelry

Iron's Gems 'n Jewelry is here for mob farms to drop and factories to take apart (Mob gear, above), so what matters is how many
different pieces there are. Each stores its pattern and materials, and all of them are one Ring or Necklace item.

- The pack's metals and crystals are materials too (`data/cube/irons_jewelry/material`), each with a bonus of its own.
  Materials nothing here makes (silver, Allthemodium, Vibranium, Unobtainium) are off.
- Random jewelry takes common materials 19 times in 20 (the `cube:common_metal` and `common_gem` tags). Any material was
  as likely as its quality, so 8% of pieces had netherite.
- Gems have no ore, so farms are their source.
- What needed villagers or XP has another use. The Ring of Haggling is the Ring of Reach, which gives emeralds one, and
  lapis helps with moving in water. Artisan Scrolls craft, since Jewelers sold them.
- Emerald jewelry doesn't make emeralds when its wearer attacks. That paid players to stand and hit things.

## Rare biomes

A rare biome is millions of blocks away: one site per 4,096-chunk cell, 1 in 10,000. Rarity from biome noise, about 1,000
blocks, isn't rare enough. It also has to regrow under Rejuvenation Catalysts, which regenerate chunks without
structures. The Distant Shrine set this rarity and was turned off once the Orest covered it.

New ones reuse the Orest's pattern (`Orest.KINDS` in ultracube-tweaks) rather than a library like TerraBlender. A
structure set marks the site, the biome step works the site out from the seed alone, and decoration grows the features,
so a catalyst rebuilds it.

- **The Orest** is a forest of ore trees. Trunks are ore, and the canopy is Ore Leaves that drop Ore Saplings. A sapling
  grows a tree of whatever ore it's planted on, compressed ore included. Trees pick evenly from the conventional ore
  tags, so every Orest has every ore, and leftover leaves don't block regrowth.
- **The Nether Orest** is huge ore fungi, in every nether, deep ones included.
- Each Rangefinder targets one structure. A tuning keeps the scale of the dimension it was made in, so one tuned in the
  first nether reads /8 in the second. The Tuner searches its own dimension when the target generates there.
- Compression that grows with distance was set aside. Emerald cliffs and lapis caves are ideas for later.

## Questbook

- The book guides through milestones and mechanics, and the player finds the path. Write milestones as outcomes (items or
  rates), not "craft machine X".
- No acts or stages. Making things more efficiently is the loop, so organize by the jobs a factory does and let progress
  mean doing them better. It's one quest screen, so requirements can point anywhere.
- Text explains mechanics JEI can't show: pack rules, FE costs, behaviour, yields. Leave out recipes, layouts and
  troubleshooting, and keep it short.
- Ore processing is a choice with tradeoffs (Oritech's machines, Fortune in a Breaker, matter furnaces). Show the
  routes, never one right answer. Don't present EMC as a main production route.
- Side progression belongs in the book too: compressed nethers, stack upgrades, upgraded furnaces.
- Crafting the second Cube is the win, since it ends the FE limit. No quest hands out Cubes; the repeatable free one is
  a placeholder.

## Vanilla Backport

It adds the features of newer Minecraft versions, for their biomes, blocks and mobs. What broke a rule here is off, mostly in
`config/vanillabackport-common.toml`:

- Copper Golems move items between chests for free, so they can't be built. Copper chests go with them, since Sophisticated
  Storage has its own.
- Bundles, since backpacks do their job.
- The new Lodestone recipe, and the Lodestones in ruined portals. One is worth 57,352 EMC, and the new recipe took it to 264.
- Happy Ghasts stay. They fly for free, before the jetpack, but one is a slow mount rather than flight.
- Hybrid Beta gives the overworld a fixed list of biomes, so the Pale Garden, Dappled Forest and Sulfur Caves need
  TerraBlender. It leaves the other biomes where they were: under 1% of a sampled world changed. Orests don't use it.
- Its mobs have drops for the Soul Infuser, and Parched carry gear like Strays. Spears and copper gear are processed like the rest.

## Adding a mod

Check it for FE generators, tick accelerators, wireless FE (cables, poles, FE carried as items) and fake players that
work without FE, and remove them through `global.generators`, `global.wirelessEnergy` or `global.duplicates` in KubeJS.
Scan its jar for `extractEnergy`, `consumeFuel`, `consumePlayerFuel` and `removeEmc` to find costs that need a tooltip.
Tooltip lines go in ultracube-tweaks (`tooltip/CostLines`) or ProjectFE (`TooltipTable`, `EmcUseTable`), and balance
mixins in ultracube-tweaks.

## Settled

- Creative flight is the Eclipse Chestplate or ProjectE's Red Matter tier. The jetpack is the early option, or a Happy Ghast
  to ride.
- Dark and Red Matter tools keep their area abilities for free, as the reward for making them. Just Dire Things' block
  abilities cost 2 durability when unpowered.
- The Time Wand doesn't work on The Cube.
