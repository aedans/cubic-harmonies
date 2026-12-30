// The Energy Pipe spreads a Battery Box's FE over the machines around it, before there are networked pipes to move
// batteries with. It's free for 2 blocks, then loses 25% a block (cube-tweaks), so it's made of what a player has by the
// first Battery Box and not Oritech's electrum. Its framed and duct versions keep Oritech's recipes.

ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:crafting/energy' })
  event.shaped('6x oritech:energy_pipe', ['ccc', 'rrr', 'ccc'], {
    c: '#c:ingots/copper',
    r: '#c:dusts/redstone',
  }).id('oritech:crafting/energy')
})
