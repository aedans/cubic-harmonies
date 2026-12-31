// A mod's decompiled source, lang files and configs, looked up by class name or by searching. The pack's own code comes
// with it, since its mixins change what the mod's classes do.

export type Doc = { path: string; text: string }
export type Library = {
  docs: Doc[]
  // The mod's classes by name.
  classes: Map<string, Doc>
  // The pack's own files.
  pack: Doc[]
  // The pack's mixins, by the name of each class they change.
  mixins: Map<string, Doc[]>
  // Minecraft's own classes by name, which the mod's extend and call.
  vanilla: Map<string, Doc>
}

const MAX_MATCHES = 40
const MAX_LINE_CHARS = 300

const fileName = (path: string) => path.slice(path.lastIndexOf('/') + 1)

export const className = (path: string) => fileName(path).replace(/\.java$/, '')

const byClass = (docs: Doc[]) => new Map(docs.filter(doc => doc.path.endsWith('.java')).map(doc => [className(doc.path), doc]))

const mixinTargets = ({ text }: Doc): string[] =>
  [...text.matchAll(/@Mixin\(([^)]*)\)/g)].flatMap(([, targets = '']) =>
    [...targets.matchAll(/(\w+)\.class|"[\w./$]*?(\w+)"/g)].flatMap(([, literal, name]) => literal ?? name ?? []))

export const library = (mod: Doc[], pack: Doc[], vanilla: Doc[] = []): Library => ({
  docs: [...mod, ...pack, ...vanilla],
  classes: byClass(mod),
  vanilla: byClass(vanilla),
  pack,
  mixins: new Map([...Map.groupBy(pack.flatMap(doc => mixinTargets(doc).map(target => ({ doc, target }))), found => found.target)]
    .map(([target, found]) => [target, found.map(({ doc }) => doc)])),
})

// By its path, or just a class's name.
export const findDoc = (lib: Library, name: string): Doc | undefined =>
  lib.docs.find(doc => doc.path === name) ?? lib.classes.get(className(name))
    ?? lib.docs.find(doc => fileName(doc.path) === fileName(name) || className(doc.path) === className(name))

// Data files named after an item, like its loot table. The pack's replaces the mod's at the same path.
export const dataFor = (lib: Library, id: string): Doc[] => {
  const inData = (path: string) => path.slice(path.lastIndexOf('data/'))
  const named = lib.docs.filter(doc => doc.path.includes('data/') && fileName(doc.path) === `${id}.json`)
  return named.filter(doc => lib.pack.includes(doc) || !named.some(other => lib.pack.includes(other) && inData(other.path) === inData(doc.path)))
}

export const mixinsFor = (lib: Library, doc: Doc): Doc[] => lib.pack.includes(doc) ? [] : lib.mixins.get(className(doc.path)) ?? []

const METHOD = /^\s{1,8}(@Override )?(public|protected|private|static|default|abstract)\b[^;=]*\(/

// A file with its line numbers, like cat -n. A class starts after its imports. One that doesn't fit ends with a list of
// its methods, to read from.
export const numbered = (doc: Doc, offset: number, limit: number): string => {
  const lines = doc.text.split('\n')
  const imports = doc.path.endsWith('.java') ? lines.findLastIndex(line => /^(import|package) /.test(line)) + 1 : 0
  const from = offset <= 1 ? imports : offset - 1
  const shown = lines.slice(from, from + limit), left = lines.length - from - shown.length
  const methods = lines.flatMap((line, index) => index >= from + limit && METHOD.test(line) ? [`${index + 1}\t${line.trim().slice(0, 120)}`] : [])
  return [
    `=== ${doc.path}`,
    ...shown.map((line, index) => `${from + index + 1}\t${line.slice(0, MAX_LINE_CHARS)}`),
    ...left > 0 ? [`[${left} more lines: read on with offset ${from + shown.length + 1}]`, ...methods.length ? ['Methods further on:', ...methods.slice(0, 120)] : []] : [],
  ].join('\n')
}

// The classes that decide what a class does as much as it does itself: those it extends, and the block entity behind a
// block.
export const relatedTo = (lib: Library, doc: Doc): Doc[] => {
  const names = [
    ...[...doc.text.matchAll(/\bextends (\w+)/g)].flatMap(([, name]) => name ?? []),
    ...doc.text.match(/\b\w+(BlockEntity|TileEntity|BE)\b/g) ?? [],
  ]
  return [...new Set(names)].flatMap(name => lib.classes.get(name) ?? []).filter(other => other !== doc)
}

// What every block, item or mob is built on, which says nothing about the one at hand.
const COMMON = new Set(['Block', 'Item', 'BlockItem', 'BlockEntity', 'BaseEntityBlock', 'Entity', 'LivingEntity', 'Mob', 'Player'])
const MAX_VANILLA_CHARS = 15_000

// The Minecraft classes a mod's class extends. A block built on TNT is lit by redstone, and only TNT's own code says so.
export const vanillaParents = (lib: Library, doc: Doc): Doc[] =>
  [...doc.text.matchAll(/\bextends (\w+)/g)].flatMap(([, name = '']) => COMMON.has(name) || lib.classes.has(name) ? [] : lib.vanilla.get(name) ?? [])
    .filter(parent => parent !== doc && parent.text.length <= MAX_VANILLA_CHARS)

const QUOTE_CONTEXT = 12

// The lines around a quote, or nothing if the file doesn't have it.
export const excerpt = (lib: Library, file: string, quote: string): string => {
  const doc = findDoc(lib, file)
  const first = quote.split('\n').map(line => line.trim()).find(line => line.length > 5)
  const lines = doc?.text.split('\n') ?? []
  const at = first === undefined ? -1 : lines.findIndex(line => line.includes(first))
  return doc && at >= 0 ? `=== ${doc.path}, from line ${Math.max(at - QUOTE_CONTEXT, 0) + 1}\n${lines.slice(Math.max(at - QUOTE_CONTEXT, 0), at + QUOTE_CONTEXT + 1).join('\n')}` : ''
}

const firstSentence = (text: string) =>
  (text.match(/\/\*\*([\s\S]*?)\*\//)?.[1] ?? '').replace(/^\s*\*/gm, '').replace(/\s+/g, ' ').trim().split(/(?<=\.) /)[0] ?? ''

// Every class of this mod that the pack changes, since nothing in the mod's own code says so.
export const changedClasses = (lib: Library): string[] =>
  [...lib.mixins].filter(([target]) => lib.classes.has(target)).map(([target, mixins]) => `${target}: ${mixins.map(({ text }) => firstSentence(text)).join(' ')}`)

// Plain text, ignoring case. Imports only say that a name is used, so they're left out.
export const search = (lib: Library, term: string): string => {
  const wanted = term.toLowerCase()
  const matches = wanted === '' ? [] : lib.docs.flatMap(doc => doc.text.split('\n').flatMap((line, index) =>
    line.toLowerCase().includes(wanted) && !line.startsWith('import ')
      ? [`${doc.path}:${index + 1}: ${line.trim().slice(0, MAX_LINE_CHARS)}`]
      : []))
  const more = matches.length > MAX_MATCHES ? [`[${matches.length - MAX_MATCHES} more: search for something narrower]`] : []
  return [`=== search: ${term}`, ...(matches.length ? matches.slice(0, MAX_MATCHES) : ['no matches']), ...more].join('\n')
}
