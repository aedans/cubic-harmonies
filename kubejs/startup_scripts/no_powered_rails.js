// Track that pushes carts along by itself. A line of it needs redstone all the way and more at every corner and hill,
// and it never costs anything to run, so locomotives pull trains instead. Their recipes are removed in
// server_scripts/no_powered_rails.js and they're hidden from JEI in client_scripts/no_powered_rails.js. Track that's
// already placed still works. Locking track stays, since stations need it, and so does transition track, which gets
// locomotives up to high speed.

global.poweredRails = ['minecraft:powered_rail', 'railcraft:booster_track_kit', 'railcraft:control_track_kit']

// Electric track is already gone (no_wireless_energy.js)
const POWERED_BOOSTERS = ['iron', 'abandoned', 'high_speed', 'reinforced', 'strap_iron']
const POWERED_CONTROLS = ['iron', 'abandoned', 'reinforced', 'strap_iron']

POWERED_BOOSTERS.forEach(track => global.poweredRails.push(`railcraft:${track}_booster_track`))
POWERED_CONTROLS.forEach(track => global.poweredRails.push(`railcraft:${track}_control_track`))
