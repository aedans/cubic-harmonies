# Design

What the pack is going for, and the decisions behind it. Prices are in `PRICING.md`, recipe amounts and materials in
`INGREDIENTS.md`, quest text in `QUESTS.md`, and unfinished ideas in `TODO.md`.

## Principles

- **One Cube.** The pack is about spending one Cube's FE well, in a factory the player designs. The Cube is the only FE
  source, and only its own harmonics add to it, so FE scarcity is the main balance lever. Anything that makes FE, moves
  it freely or skips an FE cost undercuts the pack. FE reaches machines only from an adjacent Cube or Battery
  Box, or with a loss through Energy Pipes or Oritech's Enderic Laser (Moving FE, below). A carried Cube powers the items in its player's inventory at the same 50 FE/t, holding 72,900
  FE so the Philosopher's Stone can clear 9×9×9 blocks at once. It's empty when picked up, so breaking and placing it makes no FE. It's still the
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
- **Items explain themselves.** A player who has never used the mod can tell what an item does without a wiki, whichever
  mod it's from (Tooltips, below).

## Progression

The pack is short and free-form: a few goals everyone works toward, and any route between them. Bottlenecks and rewards
guide the player from one thing to the next. New content makes the pack wider, not longer, so someone who never builds a
wolf farm finishes in about the same time as before it was added. Recipes that don't follow this yet are in `TODO.md`.

### Goals

1. **The Advanced, Elite and Ultimate Tables.** Each takes every resource in its tier, in amounts that need automation but not
   a perfect factory. That list of resources is fixed. New content adds ways to make them, never another one to
   automate, and a gate doesn't get dearer because something new made it easier.
2. **Every harmonic at once.** This finishes the pack, and its cost never goes up. Its reward is a trophy that tells players
   they can stop here, as absurd and showy as Avaritia's infinity gear without being a set of tools or armor. It
   makes the player powerful and does nothing for a factory, so the second Cube is as hard with it. The FE every harmonic
   brings pays for the second Cube, so it can't make the rest of the pack trivial.
3. **The second Cube.** For players who want to keep going. It takes everything, at a scale only a factory with every
   optimization reaches in reasonable time, so it gets harder whenever one is added.

Size a goal by the hours of FE it takes at what a player makes by then, for an ordinary factory and for the best one
(`PRICING.md`, Goals), not by its EMC.

### Between the goals

- **Getting a resource is easy, and scaling it takes the work.** No resource should be automated once and forgotten.
- **There's always something to build while a goal fills up**, and it's worth more than waiting. Optimizing has to save more time than it takes to
  build, so goals lean long, about 20 to 40 hours to the crown for a player who knows the pack, and their FE is spread over what players can
  improve. Every optimization saves time on a goal after it (`PRICING.md`, Goals). Waiting always works, but it's the slowest way.
- **FE matters more the further a player gets.** Few new things open late, on purpose. Each goal costs more, so every optimization saves more on
  it than on the last, and running short of FE sends players back to the optional content they skipped.
- **Optimizations stack.** Each improves a step of a line that already works and stays worth having later on, as wolves
  replace a farm's Clicker but not its cage. Players can skip any of them until the second Cube.
- **What replaces an automation needs it first.** If a new one does the whole job of an older, slower one, unlocking it takes
  what the older one makes, in bulk. An Orest does everything Deep Drills and catalysts do, so its Rangefinder takes their raw ore in the Elite Table, a table after catalysts,
  enough that drilling it beats waiting on a condenser.
- **Rejuvenation Catalysts regrow anything, but cost more FE than a line built for the job.** Some of what the gates take
  should come well only from catalysts, so they're needed without replacing the rest.
- **More FE is one optimization among many.** Harmonics open a little before the best possible factory would need more
  than The Cube makes, so players choose between making FE and saving it. Much earlier and nobody would bother saving
  it. Later and there'd be no choice.

### Mechanics

- **Introduce them by how hard they are to understand**, not by table. The ones that stand alone can be learned in any order, and the
  rest come after what they build on: networked pipes after plain ones, and moving batteries around a factory after
  networked pipes, since it's very hard without them. Energy Pipes and Enderic Lasers cover the time before that, at a loss.
- **Nothing is locked behind a stage.** Hold a mechanic back softly, with a recipe that gets much cheaper later. Networked pipes
  especially: they're more complex than plain pipes, but make a complex factory simpler.

### What comes when

This order comes only from what things are made of.

- **First:** vanilla tools, backpacks, ore boulders, and an Energy Condenser, which needs no FE to make and gets the player The
  Cube. Mob farms and Soul Cages can come right after, with the Nether at most.
- **Then the automation toolkit:** Tier 1 Goo and Ferricore, Just Dire Things' machines, the Pulverizer, pipes, batteries and the
  Basic Auto Table. The first few of each are cheap enough to craft by hand. A factory's worth takes a part gate (Recipes, below).
- **Then bulk:** the Deep Drill, made of wood, ends hand mining, and Tier 2 Goo, the Foundry, the Centrifuge and the Assembler take
  compressed blocks. The Assembler then makes more of them for about a quarter as much.
- **The tables** open deeper compression, and so deeper nethers, and the coils for one degree of harmonics each. The Advanced
  Table also makes Rejuvenation Catalysts. Tier 4 Goo comes after it and is for the Ultimate.

The Cube comes with the first Energy Condenser, so everyone starts with one, and makes 50 FE/t from then on, and holds 10 minutes of it. Harmonics are the only way to raise that, to about 2,000 with every degree.

ProjectE runs alongside all of this and is core, never optional: a feature isn't justified by being "the non-ProjectE
route". The first condenser fills gaps early, and Dark and Red Matter are ingredients of the later tables.

When placing something new, ask what the player can realistically have by then, not which mod or dimension it's from.
The Nether is easy to reach early, and one machine can always run next to The Cube, so neither makes an item late.

## EMC

EMC lets the player choose what to farm and ties up loose ends in production. Its FE cost makes it impractical for major
automation: an item condensed takes half as much FE again as the work it's priced by (`PRICING.md`, Exchange rates).

An item is worth what making it by hand costs, not its cheapest route. Otherwise condensing would always beat the
crafting grid, and hand recipes would go dead once an item is learned. Efficient machines are the reward instead, so a
new machine route doesn't lower an item's EMC if a hand recipe exists. Overpricing can't be farmed; underpricing is the
real bug, because condensing then skips work. Extend `emc/GenericRecipeMapper` in ultracube-tweaks before writing values
by hand.

The Transmutation Tablet comes early, for one Dark Matter, because inventory space is short. FE is its limit: it pays
from what the player carries, all at once, and a carried Cube holds 72,900 FE, 73 seconds of its output, so pricier items need a battery.

## Recipes

- **Individual tech takes a couple of materials**, different ones from the next thing, so a player can decide "I want
  more X, so I should automate Y and Z". When recipes ask for everything, automating the whole set unlocks lots of tech
  at once. Farmable materials with no use, as wood was, should get one.
- **Gates take everything in their tier.** Those are only the Advanced, Elite and Ultimate Tables and the harmonics. No resource is
  more than about a third of a table's FE, so each is worth improving, and none is there only for show.
- **Gates need automation.** Follow Oritech's pattern: a wasteful hand recipe, a machine recipe about four times cheaper,
  and bulk that grows with the tier. Pick compression levels rather than exact amounts, and mix sources (ore, goo, mob
  drops) in one gate. Don't strip EMC to force automation: it's meant to leave some choice of what to automate.
- **Compressed blocks in a recipe are one level.** The levels look alike, and each is nine times the last, so a recipe never takes one
  material at two levels, and a crafting grid's compressed blocks all match. Plain blocks beside them are fine. The tables and
  harmonics mix levels between materials, to even out what each costs: level-1 bronze is more FE than level-2 rotten flesh.
- **The tools to automate with stay cheap**: Tier 1 Goo, Ferricore, the Basic Auto Table and wooden pipes. Soul Cages and
  other mob farms stay early too.
- **Parts have gates of their own.** Pipes, batteries, Battery Boxes and Just Dire Things' machines cost about eight times as
  much by hand as in the machine that makes them (four times for some of the machines), so a few can be made by hand and
  a big factory needs the efficient recipe. Their EMC is the hand price, so players craft and stock them instead of condensing
  them when they run out.
- **Spread the part making out.** The Basic Auto Table makes pipes, and comes first. The Assembler makes batteries, boxes and
  machines, and the Foundry alloys. Those two are level, and neither needs the other, so a player picks which to have first.
- **Conveniences stay cheap.** The Equipment Charger only saves carrying a battery, so it takes nothing past the parts for one.
  The Target Designator only aims the Enderic Laser, which is useless without it, so it's cheaper than the laser and needs no machine.
- **Each kind of pipe has its own step.** Wooden pipes are cheap by hand, the others take the Basic Table, networked pipes a
  silicon line (quartz blocks from an Auto Table into a Pulverizer), and Recipe Pipes the Assembler.
- **Crafting on request comes after keeping stock.** Recipe Pipes are cheap only in the Assembler, so players first build
  lines that keep parts in stock, with an Auto Table and stocking pipes. It isn't a bulk gate, since autocrafting is how
  players get through those.
- **A gate costs at least 20 minutes of The Cube to buy with EMC, and a table at least a night**, so waiting for it is never quicker than
  building its farm.
- **Each goo is made of the one below it, in bulk**, so its farm is one a player already has: rotten flesh for Tier 2, blazes for Tier 3. What a
  goo eats takes a visit, and can come from further on. Tier 3 needs the Assembler, since by hand each tier would multiply the last.
- **Three tracks run side by side and meet at the tables**: goo, Oritech's machines and farms. Goo is the only source of its metals, and the other
  two are soft gates, where doing without costs more. Don't chain progression through Just Dire Things' ores.
- **A gate's farm keeps paying off.** Something players build many of takes the same material afterwards: Wooden Ties go
  into every Deep Drill, blaze powder into Speed Addons and Tier 3 Goo, and tin and zinc into the Assembler and then batteries and boxes.
- **A farm should beat condensing as soon as a player can build it**: at least twice as fast, for at most half the FE, counting the kills and
  the moving, not only the spawns (`PRICING.md`, Mob farms). For cheap drops that's all the cages The Cube can power, not one. If
  a farm doesn't, make it more efficient. Looting, better swords and the rest are extra, never what makes it worth building.
- **Size a gate by how its farm is powered.** Farm FE sets how much hauling it takes, and condensing time decides whether the farm is
  worth building. These are sizes to aim for, not stages that lock anything. Ore is too cheap in FE to size that way, so size it by condensing alone.

  | | Powered by | Farm FE a main material | Condensing all of it | Such as |
  | --- | --- | --- | --- | --- |
  | Manual | The Cube beside it, or nothing | under 20k | a few minutes | Tier 1 Goo, Ferricore, first pipes |
  | Bulk | one farm, beside The Cube, on a laser or on batteries carried by hand | 100k to 300k | 20 to 60 minutes | Tier 2 Goo, the Deep Drill, the Foundry, the Assembler |
  | Automatic | several farms at once | 400k into millions | 6 hours or more | the tables and harmonics |

- **No farm beats waiting by much on one small purchase**, since it can't save more than the wait. So gates reuse the same materials.
- **Custom machines are single blocks** in cube-tweaks. Modular Machinery is gone: only the Compressor and Decompressor used
  it, and a casing, its alloy and 23 buses each were a lot of mod for two machines that only Compress's blocks go through.
- **Foundries and Assemblers are half gates**: a broad bulk recipe by hand, and an Assembler copy from two materials,
  since players need several.
- **Ladders are the way down to the drills**, so they're fast: Iron Ladders' tiers take one Ferricore, Blazegold, Celestigem or
  Eclipse Alloy for eight, not the alloys furnaces and storage take, which would cost too much for a shaft. The Ferricore
  one is the big step, four times a vanilla ladder's speed going down, since that's when the Deep Drill comes. The mod's
  other ladders are removed as cheap ways around them.
- **Bulk ore isn't needed before the Deep Drill**, whose own bulk is wood. Until then metal comes from boulders, which are tiny, and from
  mob gear: zombies' copper and gold and skeletons' iron. Nickel, tin and zinc come in bulk only from the Drill, for the Assembler after it.
- **Farms come in the order they're hard to power**: zombies beside The Cube, then skeletons and trees, then drills on a laser, then blazes on
  batteries, once the Assembler makes those cheaply. Moving batteries between several remote farms is a hard logistics problem, so nothing
  at the Ferricore tier should ask for it. One farm can be fed by hand, and having several is what makes automating it worthwhile.
- **Crops wait for goo soil**, from a Blazegold Hoe. The Foundry's hay and Raw Biopolymer are what take them.
- **Trees have a ladder of their own**: a Breaker alone loses to condensing, Treefeller beats it, and giant spruces need a Blazegold Axe. A felled tree
  costs the FE of one log, so more logs for each one placed is what pays.
- **Coke Ovens are free and slow, and the Centrifuge makes creosote fast for FE.** The first Deep Drill comes before the Centrifuge, so it takes ovens.
- **Rejuvenation Catalysts come after the drill and ore processing**, made in the Advanced Table from TNT and Repair
  Talismans. Late gates keep needing process farms (goo, tin, zinc, coke, creosote, crystals, oil), so the endgame
  improves farms instead of spamming catalysts.
- When a recipe goes over the stack limit of 9, scale everything per item by one factor so its ratios stay intact.

## Early resources

Every early bottleneck up to the first Energy Condenser has a route besides the vanilla one, about as easy as mining and
only meant to last until the condenser. That route shouldn't need the Nether or a diamond pickaxe.

- **Ore**, except platinum, comes from Oritech's resource node boulders on the surface. A player should never have to find more than one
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
  waiting. A sapling by a flower always grows with a nest (cube-tweaks), so finding one isn't luck. Trees in new terrain keep
  vanilla's chances. Nothing takes honeycomb in bulk, and the condenser makes the rest.

Rejuvenation Catalysts regrow ore later, and platinum is what they're for. It has no resource node, a few ore in rare boulders and
no copy in the nethers, so a catalyst at bedrock is the efficient way to it from the Elite Table on. For other ore a drill takes far
less FE. Sand, soul sand and glowstone were tried on paper: one block from a deep nether is already compressed, and
compressed sand costs almost nothing to condense. Catalysts restore worldgen features, never structures or block entities. Large Ore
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
  is neither a battery nor a lossless FE cable. Battery Boxes and The Cube fill it like a machine, so it gets its even share and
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
- Every label works in every item filter (cube-tweaks), not only in pipes: Railcraft's loaders, unloaders and detectors, Just
  Dire Things' machines and Sophisticated upgrades. A train that stops at several sites needs it, or the second site's
  unloader would take the empty batteries from the first.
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
- Rejected: a power switch block, since a row of them would be an FE cable with no loss.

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

Railcraft Reborn and Sophisticated Storage in Motion carts are the long-haul tier. Loaders pay
FE for each stack and unloaders are free, so an outpost that ran out can still take the battery that brings it back. They use
the chests beside them, as in plain Railcraft: when only pipes could fill them, Stock mode counted only the unloader's own slots.

A power outpost is an unloader, a side loader and a Battery Box, with no pipes. The unloader stocks spares by the Full Charge
Label, and the loader takes out empties as they run out (cube-tweaks). Swapping part-used batteries at each
visit was tried, and a train without full ones left the outpost with none.

A network is a one-way ring in the Nether with a line to each place, tested down to nether 7 (`HubNetworkTests` in cube-tweaks). One
train can go round every place by tickets. With several, the line home needs a track each way through a wide portal, since trains
that meet head-on stay stuck. Where tracks join, they take turns by themselves, without signals.

Only carts take items through nether portals, so each nether is a stop on a railway and each side stays its own factory.
Pipes used to cross for 25 FE a stack, but with portals close together, and the Nether's shortcut under the overworld, they beat rail at its
own job. Trains cross on plain rails that end at the portal, linked and in order (cube-tweaks), so rail is worth building.

Locomotives pull every train, so powered rails, booster track and control track are removed (`no_powered_rails.js`). They needed redstone all along a
line and more at every corner and hill, and then ran for free. Track already placed still works. The first railway is a steam
locomotive, a storage cart and a Worldspike cart, with a loop at each end (`RailLineTests` in cube-tweaks). A lone cart going back
and forth has simpler track, but needs a Worldspike every 48 blocks.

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

## Moving FE

Each way to move FE has its own job, and batteries are the efficient one. So FE can be spread around before networked
pipes, without making them pointless.

| | Reaches | Arrives |
| --- | --- | --- |
| Touching a Battery Box or The Cube | | 100% |
| Energy Pipe | 1 or 2 blocks | 100% |
| | 3, 4, 5 | 75%, 50%, 25% |
| Enderic Laser | 128 blocks, one target | 50% |
| Batteries by pipe or cart | anywhere | about 100% |
| Batteries by cart through a portal | the next nether | about 100% |

- **The Cube holds 10 minutes of its output, 600,000 FE.** When it held almost none, FE was lost whenever nothing took it, and players kept condensing
  so as not to waste it. Ten minutes covers a while of building, but it's under a third of the smallest bulk gate condensed, so nobody waits for it to fill
  and buys one. It makes no FE, and breaking The Cube loses what it holds. It matters before dipoles, which a chest stores far more of for
  almost nothing.
- **The Cube gives up to 1,000 FE/t, as a Battery Box does**, so what it holds is quick to spend. Batteries are for moving FE, not storing it beside
  The Cube: 1M FE of them costs about 8M FE.
- **Energy Pipes joined to The Cube don't join Battery Boxes.** They never charge one, and the joint looked like they did.
- **Energy Pipes spread a Battery Box's FE over the machines around it.** They're Oritech's, with the loss added. The free
  blocks are room to breathe, so machines needn't all touch a box. Any more and one box would cover a whole room.
- **They never feed Battery Boxes**, or other battery blocks. A box would push FE back into the cable, and boxes and cables in
  turns would carry it any distance for free.
- **Enderic Lasers power a remote site early**, for amethyst and ender pearls. Replacing one with batteries later doubles what
  arrives. The Atomic Forge takes FE only from a laser, so it loses none.
- **The next portal works right after the last** (cube-tweaks). Portals ignored a player for half a second after leaving one,
  and touching another started that again, so nethers with portals close together needed stepping out and back in.

## Machine reach

Just Dire Things' machines pay their price again for each block they reach past the one in front of them (`PRICING.md`,
Machines and abilities). A big area is the easy way to start, and a packed build, with a machine and power at every face,
is the efficient one. Without it, one Breaker with an 11-wide box did the work of a whole layout, and one beside The Cube
could work through walls a dozen blocks away, which was close to wireless FE.

- The build to aim for is a goo block with a Breaker and a Placer on each side and a Clicker on top. No Battery Box touches
  them all, so placing the boxes is part of the puzzle. Two blocks of
  Energy Pipe are free, which makes it easier, but machines still pay to reach, so the machines themselves stay packed around the goo. Machines don't
  pass FE to each other, since that would be a cable with no loss.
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
- **The Philosopher's Stone clears oil** (`data/cube/pe_world_transmutations/oil.json`, `clear_oil.js`). An oil spring's column spills over the
  land around it, long before there's a Pump. It costs twice what a Pump takes and gives no oil, so Pumps keep their job.
- **Nothing needs a geode.** The Philosopher's Stone turns a diamond and lapis into 2 amethyst shards, and one is enough for the condenser to
  copy. Piglins' jewelry has some too, but only one kill in 150 drops any. Budding Amethyst crafts from amethyst and ender pearls (`budding_amethyst.js`). The
  diamond is only for the first shards: the laser grows them for less (`PRICING.md`).
- **End: balance 16 colors** (`end_colors.js`). A full set makes about four times as much. The world's seed sets how
  often each color drops, so no guide can give the ratio. Changing a color loses half and takes FE, so dyeing and
  washing shulker boxes are gone and colors have no EMC, the one exception to giving everything a value.
- Gear comes from what a mob holds as it spawns (cube-tweaks), so wild and caged mobs are the same. Only kills by a
  player or a Clicker drop it.
- Overworld mobs always drop the gear they have, and never get vanilla's, so what players see is what they get. Tune how many mobs have gear,
  never its drop chance.
- The Cube and Battery Boxes give no light. They power what they touch, and lit up a cage beside them enough to stop
  every monster.
- Interdiction Torches reach 12 blocks in every direction, not a cube of 8, so one past each corner of a cage's room gathers
  mobs at the middle of the far wall. That's what players try first, and a cube sends them to the far corners. Their light
  is 12 too, so they still go outside the room.
- Soul Cages follow the same rules at every tier: no player nearby, the mob's own spawning rules, and redstone turns them
  off. Tiers only make them faster (`config/soulshards/tiers.json`). Soul Shards' own check for light at the cage is off,
  since it stopped animals, which need light. Their mobs don't despawn for being far from players, so a
  Worldspike keeps a farm running from anywhere.
- Soul Cages take FE like a machine with a home climate: an eighth of it, at twice the speed, in the mob's own
  dimension. Every nether counts as the Nether. Going far stays a bonus.
- The Soul Infuser makes shards from a mob's own drops and FE. Each tier takes many more drops, 5 to 9 minutes of the
  cage before it and 17 for tier 5, so a farm's output grows it. Every mob has a drop of its own there, and
  rarer ones count as several (`soul_shards.js`). Combining shards is cheaper than filling one, for more blanks and handling, but starts at tier 2: sixteen tier 1 shards
  would skip almost all the drops.
- Copper Pipes can leave what's in their filter, so one can empty a repair chest of what's finished.
- No enchanted gear: enchanting is the player's to do (below), and drops would skip it.

## Enchanting

- **Books craft up to each enchantment's usual highest level** (`server_scripts/enchanted_books.js`), each from the level below and
  one block that suits it, and go on gear in a crafting grid. The block is compressed once more each level, so a level costs nine times the
  last: III is early, IV waits for the Advanced Table and V for the Elite. A few loose items a level were seconds of condensing.
  Pick a block that's cheap to farm and slow to condense.
- **Levels past that take souls**, which is what Oritech's Enchanter and Arcane Catalyst are for. The Enchanter has no highest level
  (cube-tweaks), but needs another catalyst around it for each one. It only starts from the usual highest, or 155 souls would make
  a Smite V from nothing.
- **An enchantment should save FE or change what a farm makes.** A Clicker pays by the hit, so damage matters when it takes a hit off
  a kill, and nothing in between does.
- **Each farm wants its own sword.** Smite, Bane of Arthropods and the pack's Frostbite (blazes, striders and magma cubes, the mobs
  vanilla's freezing hurts more), Downpour (endermen) and Rounding (creepers and slimes) add 2.5 damage a level against their mobs, and only
  one goes on a sword. At level III they save a hit that Sharpness needs XIV for. Each is for a few mobs, not a dimension, so the rest,
  like piglins, ghasts and shulkers, only take Sharpness.
- **Each enchantment's book looks different** (Beautiful Enchanted Books). The pack draws the four it lacks, on that mod's book
  (`tools/textures/books.ts`). An enchantment added to the pack needs one too.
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

- **Goals carry the story.** They're The Cube, the three tables, every harmonic at once and the second Cube, in a line down
  the middle. Their text is only theme: the recipe shows what a goal takes and what it opens, and players feel how hard it is.
- **The Cube's quest is making an Energy Condenser**, with The Cube as its reward, so nobody misses the condenser. It's the
  one goal whose text also teaches, since players need the condenser right away.
- **The Cube is a grey goo from another world.** It spreads by giving free and easy power, so any intelligent life is
  compelled to harness it, and in the end to make another. Hint at that and never explain it. Running every harmonic is the place
  to stop, and the second Cube is what it wanted all along.
- **Everything else teaches one technique a quest**: running a Soul Cage, then herding with Interdiction Torches, then the right sword. Don't
  make a quest for each resource, since the tables already say which ones to make. New content adds a quest, never a goal.
- **No checkmarks.** Every quest completes by itself, from having an item or going somewhere.
- No acts or stages. Making things more efficiently is the loop, so let progress mean doing a factory's jobs better. It's one
  quest screen, so requirements can point anywhere, and only to what a player has to understand first.
- Text explains mechanics JEI can't show: pack rules, FE costs, behaviour, yields. Leave out recipes, layouts and
  troubleshooting, and keep it short.
- Ore processing is a choice with tradeoffs (Oritech's machines, Fortune in a Breaker, matter furnaces). Show the
  routes, never one right answer. Don't present EMC as a main production route.
- Side progression belongs in the book too: compressed nethers, stack upgrades, upgraded furnaces.
- Running every harmonic finishes the pack, and the second Cube is for players who keep going (Progression, above). The
  first quest's reward is the only Cube the book hands out, once a player.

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

## Tooltips

An item needs a tooltip when its name, its recipes and the mod's own text don't say what it does. Plain blocks,
ingredients and vanilla-like tools don't: a tooltip should mean there's something to know. Leave out empty parts, and
keep this order:

1. **Purpose**, always shown: one short line on what it's for, in plain words.
2. **Numbers**: FE, EMC, range and capacity. The main one is always shown and the rest are under Shift.
3. **How to use it**, under Shift: keys, faces, placement and what gets destroyed. Name keys by the player's binding.
4. **Pack changes**, under Shift and in teal: what would surprise someone who knows the original mod. If it only matters
   for using the item, it goes in 3.

A note replaces the mod's own description, which `tools/item-facts/hide.ts` sets to nothing in our language files, so a
note has to say anything useful that it did. Live values, like stored FE, stay. Keep a line under 80 characters where you can, with no full stop at the end, and
to about five under Shift.

ultracube-tweaks draws them from `kubejs/assets/cube_tweaks/item_notes/`, a file per mod (its README has the format).
Notes with numbers set in a script are generated by a client script, like `the_cube_harmonics.js`, so they never
disagree. FE costs come from the mod's own code (`CostLines`), so notes leave them out. For example, the Octupole
Resonator:

    Turns octupoles into FE
    1,600 FE/t, 32,000 FE per set
    [Shift]
    A set is one each of XYZ, X(Y²−Z²), Y(Z²−X²), Z(X²−Y²), X³, Y³ and Z³
    X goes in east and west, Y top and bottom, Z north and south, XYZ any face
    Holds 9 of each. Destroys any more, other harmonics and any put in the wrong face

`tools/item-facts/` has Haiku read a mod's source and write its notes, each line with the code that proves it
([its README](../tools/item-facts/README.md)). Check their numbers, clicks and conditions, and anything the pack changes,
before using them.

## Adding a mod

Check it for FE generators, tick accelerators, wireless FE (cables, poles, FE carried as items) and fake players that
work without FE, and remove them through `global.generators`, `global.wirelessEnergy` or `global.duplicates` in KubeJS.
Scan its jar for `extractEnergy`, `consumeFuel`, `consumePlayerFuel` and `removeEmc` to find costs that need a tooltip.
Tooltip lines go in ultracube-tweaks (`tooltip/CostLines`) or ProjectFE (`TooltipTable`, `EmcUseTable`), and balance
mixins in ultracube-tweaks.
Then go through its items for any that need a purpose or usage line (Tooltips, above).

## Settled

- Creative flight is the Eclipse Chestplate or ProjectE's Red Matter tier. The jetpack is the early option, or a Happy Ghast
  to ride.
- Dark and Red Matter tools keep their area abilities for free, as the reward for making them. Just Dire Things' block
  abilities cost 2 durability when unpowered.
- The Time Wand doesn't work on The Cube.
- Leaves Be Gone does fast leaf decay. Accelerated Decay would strip healthy ore trees, since it reads vanilla's leaf distance,
  which Ore Leaves keep at 7.
