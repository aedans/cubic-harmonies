// Finds the classes behind an item when its registration doesn't name them.
import type { Item } from './catalog.ts'
import type { Library } from './library.ts'

const GENERATED = /datagen|\/data\//
// How many classes that only mention an item to show.
const MOST = 3

const named = (lib: Library, id: string): string[] => {
  const name = id.replaceAll('_', '')
  return [...lib.classes.keys()].filter(found => [name, `${name}block`, `${name}item`].includes(found.toLowerCase()))
}

// Families registered in a loop go by part of the name: klein_star_ein is a KleinStar. The longest part wins.
const family = (lib: Library, id: string): string[] => {
  const words = id.split('_')
  const runs = words.flatMap((_, less) => words.slice(0, less + 1).map((_, start) => ({ start, length: words.length - less })))
  const [found] = runs.filter(({ length }) => length > 1 || words.length === 1).flatMap(({ start, length }) => {
    const name = words.slice(start, start + length).join('')
    return [...lib.classes.keys()].find(known => known.toLowerCase().replace(/(?<=.)item$/, '') === name) ?? []
  })
  return found ? [found] : []
}

// One file can define a dozen gates, so failing both, the classes that write the item's ID most.
const mentioning = (lib: Library, id: string): string[] => [...lib.classes]
  .filter(([, { path }]) => !GENERATED.test(path))
  .map(([name, { text }]) => ({ name, times: text.split(`"${id}"`).length - 1 }))
  .filter(({ times }) => times > 0)
  .sort((a, b) => b.times - a.times)
  .slice(0, MOST)
  .map(({ name }) => name)

export const withOwners = (lib: Library, item: Item): Item => {
  const known = [...new Set([...named(lib, item.id), ...item.classes.filter(name => lib.classes.has(name))])]
  if (known.length) return { ...item, classes: known }
  const relatives = family(lib, item.id)
  return { ...item, classes: relatives.length ? relatives : mentioning(lib, item.id) }
}
