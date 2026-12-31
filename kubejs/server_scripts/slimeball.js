// Before Oritech's Assembler, slimeballs only came from slimes, and leads, sticky pistons and Railcraft's circuits need them
// sooner. Wheat (24) and green dye (8) are worth a slimeball's 32 EMC between them, so nothing is gained either way.
ServerEvents.recipes(event => {
  event.shapeless('minecraft:slime_ball', ['minecraft:wheat', 'minecraft:green_dye']).id('cube:slime_ball')
})
