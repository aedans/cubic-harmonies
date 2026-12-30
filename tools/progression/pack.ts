// The pack's recipes and EMC values, read from what dump.js writes. A recipe this can't make sense of, like one whose
// result depends on its ingredients, is left out.

// One item of any of these, `count` times
export type Choice = { anyOf: string[]; count: number }
export type Recipe = {
  id: string
  // The recipe type without its mod, like "crafting_shaped" or "foundry"
  kind: string
  // The Extended Crafting table it takes, or 1
  tier: number
  time: number
  fluid: string | undefined
  inputs: Choice[]
  // Its first result. The rest are byproducts.
  output: { item: string; count: number }
}
export type Pack = { recipes: Recipe[]; emc: Map<string, number> }

type Json = Record<string, unknown>
type Tags = Map<string, string[]>

const isJson = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value)
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : value === undefined ? [] : [value])
const text = (value: unknown) => (typeof value === 'string' ? value : undefined)
const number = (value: unknown, otherwise: number) => (typeof value === 'number' ? value : otherwise)

const itemsIn = (tags: Tags) => {
  const items = (ingredient: unknown): string[] => {
    if (Array.isArray(ingredient)) return ingredient.flatMap(items)
    if (!isJson(ingredient)) return []
    const item = text(ingredient.item), tag = text(ingredient.tag)
    return item !== undefined ? [item] : tag !== undefined ? tags.get(tag) ?? [] : []
  }
  return items
}

const cells = (recipe: Json): unknown[] => {
  const { key } = recipe
  return Array.isArray(recipe.pattern) && isJson(key)
    ? recipe.pattern.join('').split('').filter(symbol => symbol !== ' ').map(symbol => key[symbol])
    : [...list(recipe.ingredients), ...list(recipe.ingredient)]
}

const counted = (choices: string[][]): Choice[] => {
  const byItems = Map.groupBy(choices, anyOf => anyOf.join(' '))
  return [...byItems.values()].map(same => ({ anyOf: same[0] ?? [], count: same.length }))
}

const outputOf = (recipe: Json): Recipe['output'] | undefined => {
  const first = list(recipe.results ?? recipe.result)[0]
  // Components make it a particular one, like a book with an enchantment
  if (!isJson(first) || first.components !== undefined) return undefined
  const item = text(first.id) ?? text(first.item)
  return item === undefined ? undefined : { item, count: number(first.count, 1) }
}

const recipeOf = (tags: Tags) => (id: string, json: string): Recipe[] => {
  const recipe: unknown = JSON.parse(json)
  if (!isJson(recipe)) return []
  const choices = cells(recipe).map(itemsIn(tags))
  const output = outputOf(recipe)
  if (output === undefined || choices.some(anyOf => anyOf.length === 0)) return []
  return [{
    id,
    kind: text(recipe.type)?.split(':')[1] ?? '',
    tier: number(recipe.tier, 1),
    time: number(recipe.time, 0),
    fluid: isJson(recipe.fluidInput) ? text(recipe.fluidInput.fluid) : undefined,
    inputs: counted(choices),
    output,
  }]
}

// Each line of a dump is a name, a tab and what it has
const entries = (dump: Json, name: string): [string, string][] => {
  const lines = dump[name]
  if (!Array.isArray(lines)) throw new Error(`The dump has no ${name}. Was it written by dump.js?`)
  return lines.map(line => {
    const at = String(line).indexOf('\t')
    return [String(line).slice(0, at), String(line).slice(at + 1)]
  })
}

export const readPack = (json: string): Pack => {
  const dump: unknown = JSON.parse(json)
  if (!isJson(dump)) throw new Error('The dump should be a JSON object')
  const tags = new Map(entries(dump, 'tags').map(([tag, items]) => [tag, items.split(' ').filter(item => item !== '')]))
  return {
    recipes: entries(dump, 'recipes').flatMap(([id, recipe]) => recipeOf(tags)(id, recipe)),
    emc: new Map(entries(dump, 'emc').map(([item, value]) => [item, Number(value)])),
  }
}
