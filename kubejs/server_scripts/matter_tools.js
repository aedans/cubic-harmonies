// ProjectE's Dark Matter tools take Celestigems in place of diamonds. They never wear out and mine and hit harder than
// anything before Eclipse Alloy, and as cheap as two Dark Matter they left no reason for the tools between, or for
// Unbreaking. Celestigem's own tools run on FE, so they last as long as a machine is fed. Red Matter tools are made from these.

const DARK_MATTER_TOOLS = ['sword', 'pick', 'axe', 'shovel', 'hoe', 'shears', 'hammer']

ServerEvents.recipes(event => {
  DARK_MATTER_TOOLS.forEach(tool => {
    event.replaceInput({ id: `projecte:dm_${tool}` }, '#c:gems/diamond', 'justdirethings:celestigem')
  })
})
