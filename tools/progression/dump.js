// Writes every recipe, tag and EMC value the running pack has to kubejs/progression.json, for main.ts to price, and stops the
// server. It's a KubeJS script: copy it into a test server's kubejs/server_scripts, start the server, and take it out
// again. It isn't in the pack's own kubejs folder, so players never run it.
//
// ProjectE has no EMC values until a reload when nobody has logged in, so it reloads once first. The reload starts this script
// over, so the file says it's been done until the dump replaces it.

const ProgressionEMC = Java.loadClass('moze_intel.projecte.api.proxy.IEMCProxy').INSTANCE
const ProgressionItems = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
const ProgressionRecipe = Java.loadClass('net.minecraft.world.item.crafting.Recipe')
const ProgressionOps = Java.loadClass('com.mojang.serialization.JsonOps')
const DUMP = 'kubejs/progression.json'
const SETTLE_TICKS = 60

let progressionStart = -1
let progressionDone = false

// main.ts works out Compress's levels itself, and there are thousands
const progressionSkips = id => id.startsWith('kubejs:compress_tiers/') || id.startsWith('compress:')

const progressionEmc = () => {
  let lines = []
  ProgressionItems.keySet().forEach(id => {
    lines.push(`${id}\t${ProgressionEMC['getValue(net.minecraft.world.item.ItemStack)'](Item.of(String(id)))}`)
  })
  return lines
}

const progressionRecipes = server => {
  let ops = server.registryAccess().createSerializationContext(ProgressionOps.INSTANCE)
  let lines = []
  server.getRecipeManager().getRecipes().forEach(holder => {
    let id = String(holder.id())
    if (!progressionSkips(id)) lines.push(`${id}\t${ProgressionRecipe.CODEC.encodeStart(ops, holder.value()).getOrThrow()}`)
  })
  return lines
}

// Only the tags those recipes take
const progressionTags = recipes => {
  let wanted = {}
  recipes.forEach(line => {
    let found = String(line).match(/"tag":"([^"]+)"/g)
    if (found) found.forEach(tag => { wanted[tag.slice(7, -1)] = true })
  })
  return Object.keys(wanted).map(tag => {
    let items = []
    Ingredient.of(`#${tag}`).itemIds.forEach(id => { items.push(String(id)) })
    return `${tag}\t${items.join(' ')}`
  })
}

ServerEvents.tick(event => {
  if (progressionDone) return
  let server = event.server
  if (progressionStart < 0) {
    progressionStart = server.tickCount
    let before = JsonIO.read(DUMP)
    if (before == null || !before.reloaded) {
      JsonIO.write(DUMP, { reloaded: true })
      progressionDone = true
      server.runCommandSilent('reload')
    }
    return
  }
  if (server.tickCount < progressionStart + SETTLE_TICKS) return
  progressionDone = true
  let recipes = progressionRecipes(server)
  JsonIO.write(DUMP, { recipes: recipes, tags: progressionTags(recipes), emc: progressionEmc() })
  console.info(`[progression] ${recipes.length} recipes`)
  server.runCommandSilent('stop')
})
