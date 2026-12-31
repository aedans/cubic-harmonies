// Finds the code that checks for an item from somewhere else, like a handler that lets you fly while you carry a ring.
// Nothing in the item's own class says it's there.
import type { Item } from './catalog.ts'
import type { Doc, Library } from './library.ts'

type Mention = { doc: Doc; lines: number[] }

const AROUND = 8
const MAX_CHARS = 9_000
// Recipes, models, creative tabs and the like name every item, and decide nothing about what it does.
const SAYS_NOTHING = /(datagen|\/data\/|recipe|integration|compat|\/jei\/|\/emi\/|creativetab|creativemode|advancement|model|render|lang|loot|villager|trades)/i

// What the code calls the item: the field it's registered in, and its own class in an instanceof.
const namesOf = ({ id, registrations, classes }: Item): RegExp | undefined => {
  const fields = registrations.flatMap(line => line.includes(`"${id}"`) || line.includes(` ${id.toUpperCase()} = `) ? line.match(/(\w+)\s*=(?!=)/)?.[1] ?? [] : [])
  const own = classes.filter(name => !name.includes('/')).slice(0, 1).map(name => `instanceof ${name}`)
  const names = [...new Set([...fields.map(name => `[.(\\s:]${name}`), ...own])]
  return names.length ? new RegExp(`(${names.join('|')})\\b`) : undefined
}

const mentionsOf = (lib: Library, item: Item): Mention[] => {
  const name = namesOf(item)
  const isOwn = (path: string) => item.registrations.some(line => line.startsWith(`${path}: `)) || item.classes.some(own => path.endsWith(`/${own}.java`))
  return !name ? [] : lib.docs.filter(({ path }) => path.endsWith('.java') && !path.startsWith('vanilla/') && !isOwn(path) && !SAYS_NOTHING.test(path)).flatMap(doc => {
    const lines = doc.text.split('\n').flatMap((line, index) => name.test(line) && !line.startsWith('import ') ? [index] : [])
    return lines.length ? [{ doc, lines }] : []
  })
}

const excerpt = ({ doc, lines }: Mention): string => {
  const text = doc.text.split('\n')
  const shown = [...new Set(lines.flatMap(line => Array.from({ length: 2 * AROUND + 1 }, (_, step) => line - AROUND + step)))].filter(line => line in text)
  return [`--- ${doc.path}`, ...shown.map(line => `${line + 1}\t${text[line]}`)].join('\n')
}

// The code around each mention while there's room, then the paths of the rest.
export const mentions = (lib: Library, item: Item): string => {
  const found = mentionsOf(lib, item).map(mention => ({ path: mention.doc.path, text: excerpt(mention) }))
  const { texts, left } = found.reduce<{ texts: string[]; left: string[]; room: number }>(({ texts, left, room }, { path, text }) =>
    text.length > room ? { texts, left: [...left, path], room } : { texts: [...texts, text], left, room: room - text.length },
  { texts: [], left: [], room: MAX_CHARS })
  return [...texts, ...left.length ? [`Also in: ${left.slice(0, 30).join(', ')}`] : []].join('\n')
}

export const mentionedIn = (lib: Library, item: Item): Doc[] => mentionsOf(lib, item).map(({ doc }) => doc)
