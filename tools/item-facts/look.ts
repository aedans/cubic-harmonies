// What every conversation about a batch's code starts from, so that it needn't fetch the obvious files itself.
import type { Batch } from './batch.ts'
import { changedClasses, dataFor, findDoc, mixinsFor, numbered, relatedTo, vanillaParents } from './library.ts'
import type { Doc, Library } from './library.ts'
import { mentions } from './mentions.ts'

type Shown = { texts: string[]; left: string[]; room: number }

// About a third of the context.
const MAX_CHARS = 90_000
const MAX_LINES = 600

const unique = (docs: Doc[]) => [...new Set(docs)]

// Each file while there's room, and then the paths of the rest.
const show = ({ texts, left, room }: Shown, doc: Doc): Shown => {
  const text = numbered(doc, 1, MAX_LINES)
  return text.length > room ? { texts, left: [...left, doc.path], room } : { texts: [...texts, text], left, room: room - text.length }
}

// With the code in front of it already, the model needs only what's about these items.
export const opening = (lib: Library, mod: string, batch: Batch, hasCode = false): string => {
  const own = unique(batch.flatMap(({ id, classes }) => [...classes.flatMap(name => findDoc(lib, name) ?? []), ...dataFor(lib, id)]))
  // Where everything is registered says nothing more than the lines quoted from it.
  const isRegistry = (doc: Doc) => batch.some(({ registrations }) => registrations.some(line => line.startsWith(`${doc.path}: `)))
  const start = own.filter(doc => !isRegistry(doc))
  const parents = unique(start.flatMap(doc => relatedTo(lib, doc))), further = unique(parents.flatMap(doc => relatedTo(lib, doc)))
  const docs = unique([...start, ...parents, ...further].flatMap(doc => [doc, ...mixinsFor(lib, doc), ...vanillaParents(lib, doc)])).filter(doc => !isRegistry(doc))
  const { texts, left } = docs.reduce<Shown>(show, { texts: [], left: [], room: MAX_CHARS })
  // What the pack's scripts say about an item, which is often a recipe but can be a rule.
  const scripts = lib.pack.filter(({ path }) => path.endsWith('.js')).flatMap(({ path, text }) => text.split('\n').flatMap(line =>
    batch.some(({ id }) => new RegExp(`${mod}:${id}\\b`).test(line)) ? [`${path}: ${line.trim().slice(0, 200)}`] : [])).slice(0, 25)
  return [
    `The items, from ${mod}:\n${batch.map(({ id, name }) => `${id}: ${name}`).join('\n')}`,
    `The modpack changes these classes of the mod. Read one to see how:\n${changedClasses(lib).join('\n') || 'none'}`,
    ...batch.map(({ id, registrations }) => `Where ${id} is in the code:\n${registrations.join('\n') || 'nowhere, so search for it'}`),
    ...batch.flatMap(item => {
      const text = mentions(lib, item)
      return text === '' ? [] : [`Other code that checks for ${item.id}. It often does something the item's own class doesn't show, so account for each:\n${text}`]
    }),
    ...scripts.length ? [`The modpack's scripts that name them:\n${scripts.join('\n')}`] : [],
    ...hasCode ? [] : [`Their classes, what those extend and use, and the modpack's changes to them:\n${texts.join('\n\n') || 'none found'}`],
    ...!hasCode && left.length ? [`Also related, to Read if you need them:\n${left.join('\n')}`] : [],
  ].join('\n\n')
}
