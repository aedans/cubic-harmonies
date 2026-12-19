// Lowers the collision speed Oritech's particle accelerator recipes need, so a craft costs about as
// much FE as Oritech's other machines spend on theirs (a few thousand to about 250,000).
//
// Bringing two particles to a combined speed s costs about accelerationRFCost x s² / 4 FE
// (config/oritech-common.toml sets it to 1), so Oritech's speeds of 500 to 15,000 cost 62,500 to
// 56,000,000. Each speed becomes 9 x its square root, rounded to 10, which makes the cost about 20 x
// the old speed: 500 becomes 200 (about 10,000 FE) and 15,000 becomes 1,100 (about 300,000 FE).
// Smaller speeds also need smaller rings. Changes are logged to logs/kubejs/server.log.

const ACCELERATOR_RECIPE = 'oritech:particle_collision'
const SPEED_FACTOR = 9
const SPEED_STEP = 10

const loweredSpeed = speed => Math.round(SPEED_FACTOR * Math.sqrt(speed) / SPEED_STEP) * SPEED_STEP

ServerEvents.recipes(event => {
  const lowered = []

  // Matched on the JSON's type, since KubeJS has no schema for Oritech's recipes
  event.forEachRecipe({}, recipe => {
    const json = recipe.json
    if (!json.has('type') || String(json.get('type').getAsString()) != ACCELERATOR_RECIPE) return
    if (!json.has('time')) return
    const speed = json.get('time').getAsInt()
    const speedNow = loweredSpeed(speed)
    json.addProperty('time', speedNow)
    recipe.save()
    lowered.push(`${recipe.getId()}: ${speed} -> ${speedNow}`)
  })

  console.info(`[accelerator speeds] ${lowered.length} lowered`)
  lowered.sort().forEach(line => console.info(`[accelerator speeds] ${line}`))
})
