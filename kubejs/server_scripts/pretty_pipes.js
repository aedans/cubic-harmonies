// Every Pretty Pipes network needs a Logistics Core (its Pressurizer, renamed) with FE to work,
// since ultracube-tweaks prices its logistics by the work they cause. So the Core takes Low
// Speed Modules instead of High ones, and the first network doesn't wait on gold.

ServerEvents.recipes(event => {
  event.replaceInput({ output: 'prettypipes:pressurizer' }, 'prettypipes:high_speed_module', 'prettypipes:low_speed_module')
})
