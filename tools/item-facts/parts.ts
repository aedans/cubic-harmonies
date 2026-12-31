// Splits a mod's chosen items into parts that each fit in a prompt with the code they use.
import type { Batch } from './batch.ts'
import { mentionedIn } from './mentions.ts'
import { className } from './library.ts'
import type { Doc, Library } from './library.ts'
import { codeOf, decides } from './whole.ts'

export type Part = { batches: Batch[]; docs: Doc[]; chars: number }
export type Need = { batch: Batch; docs: Doc[] }

// A class that uses more of the mod's than this ties everything together, so what it uses says little about an item.
const HUB = 30
// How much of a part one batch can claim, so that several share it.
const SHARE = 0.4

// The pack's screens and tooltips.
const SHOWS = /\/(tooltip|jei|jade|client|data|expansion)\//

const isPack = ({ path }: Doc) => path.startsWith('pack/')
const size = (docs: Iterable<Doc>) => [...docs].reduce((sum, doc) => sum + codeOf(doc).length, 0)

// A batch's code, nearest first, as much as fits.
export const needOf = (lib: Library, uses: (doc: Doc) => Doc[], batch: Batch, most: number): Need => {
  // Some classes register themselves, so an item's own class is never just a registry.
  const named = new Set(batch.flatMap(({ classes }) => classes.flatMap(name => lib.classes.get(name)?.path ?? [])))
  const registries = new Set(batch.flatMap(({ registrations }) => registrations.map(line => line.slice(0, line.indexOf(': ')))).filter(path => !named.has(path)))
  const wanted = (doc: Doc) => decides(doc) && !registries.has(doc.path)
  const isOurs = (doc: Doc) => !registries.has(doc.path)
  const own = batch.flatMap(({ classes }) => classes.flatMap(name => lib.classes.get(name) ?? [])).filter(isOurs)
  const from = (docs: Doc[]) => docs.flatMap(doc => {
    const next = uses(doc).filter(wanted)
    return next.length > HUB && !own.includes(doc) ? [] : next
  })
  // Their own classes and what those use come before code that only mentions them, so running out of room costs least.
  const near = [...own, ...from(own)], mentioning = batch.flatMap(item => mentionedIn(lib, item)).filter(isOurs)
  const found = new Set([...near, ...mentioning, ...from([...near, ...mentioning])])
  const { docs } = [...found].reduce<{ docs: Doc[]; room: number }>(({ docs, room }, doc) => {
    const chars = codeOf(doc).length
    return chars > room ? { docs, room } : { docs: [...docs, doc], room: room - chars }
  }, { docs: [], room: most * SHARE })
  return { batch, docs }
}

// What a class uses: the pack's changes to it, what those call, and the mod's classes it names.
export const usesOf = (lib: Library): (doc: Doc) => Doc[] => {
  const known = new Map<Doc, Doc[]>()
  const packClasses = new Map(lib.pack.filter(({ path }) => path.endsWith('.java')).map(doc => [className(doc.path), doc]))
  const uses = (doc: Doc): Doc[] => {
    const before = known.get(doc)
    if (before) return before
    const names = new Set(doc.text.match(/\b[A-Z]\w+/g) ?? [])
    const found = [...names].flatMap(name => name === className(doc.path) ? [] : lib.classes.get(name) ?? [])
    // The pack's changes to a class count as part of it, and those call the pack's own classes.
    const fromPack = isPack(doc) ? [...names].flatMap(name => packClasses.get(name) ?? []).filter(other => other !== doc && !SHOWS.test(other.path)) : []
    const all = [...new Set([...lib.mixins.get(className(doc.path)) ?? [], ...fromPack, ...found])]
    known.set(doc, all)
    return all
  }
  return uses
}

export const parts = (lib: Library, batches: Batch[], most: number): Part[] => {
  const uses = usesOf(lib)
  const left = new Set(batches.map(batch => needOf(lib, uses, batch, most)).sort((a, b) => size(b.docs) - size(a.docs)))
  const made: Part[] = []
  for (const first of left) {
    left.delete(first)
    const docs = new Set(first.docs), together = [first.batch]
    let chars = size(docs)
    for (;;) {
      const [next] = [...left].map(need => ({ need, more: size(need.docs.filter(doc => !docs.has(doc))) }))
        .filter(({ more }) => chars + more <= most).sort((a, b) => a.more / (size(a.need.docs) || 1) - b.more / (size(b.need.docs) || 1))
      if (!next) break
      left.delete(next.need)
      for (const doc of next.need.docs) docs.add(doc)
      together.push(next.need.batch)
      chars += next.more
    }
    // What's left of the room goes to the next closest code.
    for (let edge = [...docs]; edge.length;) {
      edge = [...new Set(edge.flatMap(doc => { const next = uses(doc); return next.length > HUB ? [] : next }))].filter(doc => {
        const more = codeOf(doc).length
        if (docs.has(doc) || !decides(doc) || chars + more > most) return false
        docs.add(doc)
        chars += more
        return true
      })
    }
    made.push({ batches: together, docs: [...docs], chars })
  }
  return made
}
