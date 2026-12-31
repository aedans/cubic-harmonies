// Lists a mod's items from its English lang file, with the code that registers each.
import type { Doc, Library } from './library.ts'

export type Item = { id: string; name: string; registrations: string[]; classes: string[] }
type Named = { id: string; name: string }
type Registration = { doc: Doc; code: string }
type Registered = Named & { registrations: string[]; mentioned: string[]; registeredIn: string[] }

// A class in more than this share of registrations, or this many, is part of how the mod registers items, not what one
// does.
const PLUMBING_SHARE = 0.25
const PLUMBING_USES = 30
const MAX_REGISTRATIONS = 4

const names = (lang: Doc, mod: string): Named[] => {
  const entries: unknown = JSON.parse(lang.text)
  if (typeof entries !== 'object' || entries === null) return []
  const found = Object.entries(entries).flatMap(([key, value]) => {
    const [type, namespace, id, ...rest] = key.split('.')
    const isItem = (type === 'item' || type === 'block') && namespace === mod && id !== undefined && rest.length === 0
    return isItem && typeof value === 'string' ? [{ id, name: value }] : []
  })
  return [...new Map(found.map(named => [named.id, named])).values()]
}

// Each item's statements that hold its ID as a string, or make the field it's named after, the ones that look like they register it first.
const statements = (code: Doc[], ids: Set<string>): Map<string, Registration[]> => {
  const found = code.flatMap(doc => doc.text.split(/;[ \t]*\n/).flatMap(statement => {
    const quoted = [...statement.matchAll(/"([a-z0-9_]+)"/g)].map(([, id = '']) => id)
    // Some mods take the ID from the field's name.
    const field = statement.match(/\bstatic final [\w.<>, ]+ ([A-Z][A-Z0-9_]*) = new\b/)?.[1]?.toLowerCase() ?? ''
    const mentioned = new Set([...quoted, field].filter(id => ids.has(id)))
    if (mentioned.size === 0) return []
    const registration = { doc, code: `${statement.trim().slice(-1500)};` }
    return [...mentioned].map(id => ({ id, registration }))
  }))
  // Lower is better: a call like register("id", new Thing()), then anything else about registering.
  const rank = (id: string, { code }: Registration) => new RegExp(`regist\\w*\\(\\s*"${id}"`, 'i').test(code) && /\bnew\b/.test(code) || new RegExp(`static final .* ${id.toUpperCase()} = new\\b`).test(code) ? 0
    : /regist/i.test(code) ? 1 : 2
  return new Map([...Map.groupBy(found, ({ id }) => id)].map(([id, group]) => [id, group.map(({ registration }) => registration)
    .sort((a, b) => rank(id, a) - rank(id, b)).slice(0, MAX_REGISTRATIONS)]))
}

export const catalog = (lib: Library, mod: string): Item[] => {
  const lang = lib.docs.find(doc => doc.path.endsWith(`assets/${mod}/lang/en_us.json`))
  if (!lang) return []
  const code = [...lib.classes.values()]
  const items = names(lang, mod)
  const byId = statements(code, new Set(items.map(({ id }) => id)))
  const registered: Registered[] = items.map(named => {
    const found = byId.get(named.id) ?? []
    // The class that registers the item isn't the item's own.
    const mentions = found.flatMap(({ doc, code }) => (code.match(/\w+/g) ?? []).filter(word => {
      const mentioned = lib.classes.get(word)
      return mentioned !== undefined && mentioned !== doc
    }))
    return {
      ...named,
      registrations: found.map(({ doc, code }) => `${doc.path}: ${code}`),
      mentioned: [...new Set(mentions)],
      registeredIn: [...new Set(found.map(({ doc }) => doc.path))],
    }
  })
  const uses = Map.groupBy(registered.flatMap(item => item.mentioned), name => name)
  const isPlumbing = (name: string) => (uses.get(name)?.length ?? 0) > Math.max(3, Math.min(PLUMBING_USES, registered.length * PLUMBING_SHARE))
  return registered.map(({ id, name, registrations, mentioned, registeredIn }) => {
    // A mod's own registry helpers are used by a few items at a time, so they aren't caught by how often they're used.
    const own = mentioned.filter(word => !isPlumbing(word) && !/Regist(ry|er|ration)/.test(word))
    // Some items, like Analog Redstone's gates, are written out where they're registered.
    return { id, name, registrations, classes: own.length ? own : registeredIn }
  })
}
