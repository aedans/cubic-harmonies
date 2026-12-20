// Every Pretty Pipes network needs a Logistics Core (its Pressurizer, renamed) with FE to work,
// since ultracube-tweaks prices its logistics by the work they cause. Nothing speeds items up,
// so the Core takes Blank Modules in place of the removed Speed Modules, and the first network
// doesn't wait on gold.

ServerEvents.recipes(event => {
  event.replaceInput({ output: 'prettypipes:pressurizer' }, 'prettypipes:high_speed_module', 'prettypipes:blank_module')
  global.speedModules.forEach(id => {
    event.remove({ output: id })
    event.remove({ id: id })
  })
})
