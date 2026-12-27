// ProjectE's higher Energy Collectors and Relays take compressed blocks (Compress) in place of
// the Mk1's: the Mk2 is built from level-1 blocks and the Mk3 from level-2, with the Dark or
// Red Matter and the tier below as before. Collectors take Luminessence Blocks
// (luminessence.js), Relays obsidian. The Energy Condenser Mk2 takes level-2 obsidian and one Red
// Matter around the Mk1, in place of four blocks each of Dark and Red Matter, so its bulk is one
// material. The Dark Matter Pedestal is likewise one Dark Matter on obsidian, in place of four
// Red Matter and five Dark Matter Blocks.

// Each tier's recipe, the block it's built from, and the tier and matter it upgrades
const PROJECTE_TIERS = [
  { id: 'collector_mk2', block: 'extendedcrafting/luminessence_block', level: 1, below: 'collector_mk1', matter: 'dark_matter' },
  { id: 'collector_mk3', block: 'extendedcrafting/luminessence_block', level: 2, below: 'collector_mk2', matter: 'red_matter' },
  { id: 'relay_mk2', block: 'minecraft/obsidian', level: 1, below: 'relay_mk1', matter: 'dark_matter' },
  { id: 'relay_mk3', block: 'minecraft/obsidian', level: 2, below: 'relay_mk2', matter: 'red_matter' },
]

ServerEvents.recipes(event => {
  event.remove({ id: 'projecte:condenser_mk2' })
  event.shaped('projecte:condenser_mk2', ['OMO', 'OCO', 'OOO'], {
    O: 'compress:minecraft/obsidian/2',
    M: 'projecte:red_matter',
    C: 'projecte:condenser_mk1',
  }).id('projecte:condenser_mk2')

  event.remove({ id: 'projecte:dm_pedestal' })
  event.shaped('projecte:dm_pedestal', ['ODO', ' O ', 'OOO'], {
    O: 'minecraft:obsidian',
    D: 'projecte:dark_matter',
  }).id('projecte:dm_pedestal')

  PROJECTE_TIERS.forEach(tier => {
    event.remove({ id: `projecte:${tier.id}` })
    event.shaped(`projecte:${tier.id}`, ['BMB', 'BPB', 'BBB'], {
      B: `compress:${tier.block}/${tier.level}`,
      M: `projecte:${tier.matter}`,
      P: `projecte:${tier.below}`,
    }).id(`projecte:${tier.id}`)
  })
})
