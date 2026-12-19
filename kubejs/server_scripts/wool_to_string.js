// Any wool crafts into 1 string, so string doesn't depend on spiders.

ServerEvents.recipes(event => {
  event.shapeless('minecraft:string', ['#minecraft:wool'])
})
