// Turns the tooltips Haiku wrote into the pack's item notes: node tools/item-facts/notes.ts [results folder]
// Each mod's are kept in written/<mod>.json with the code that proves them, and go to the game without it.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { all, fields, texts } from './reply.ts'
import { tooltipFrom } from './tooltip.ts'
import type { Line, Tooltip } from './tooltip.ts'

type Written = Map<string, Tooltip>
// An item that shares another's note, and what's different in its own. Its ID can name another mod's item.
type Kin = { id: string; purpose?: string; numbers?: string[]; use?: string[]; swap: string[][]; drop: string[] }
type Note = { items: string[]; purpose: string; numbers?: string[]; use?: string[]; changes?: string[] }

const HERE = import.meta.dirname
const WRITTEN = join(HERE, 'written')
// Items that differ from a written one only in what they're made of, like Railcraft's reinforced tracks.
const KIN = join(HERE, 'kin')
const NOTES = join(HERE, '../../kubejs/assets/cube_tweaks/item_notes')
// Older versions of a mod's results, like railcraft-unfixed, have a dash.
const MOD = /^[a-z0-9_]+$/

const parse = (path: string): unknown => JSON.parse(readFileSync(path, 'utf8'))
const jsonIn = (dir: string): string[] => readdirSync(dir).filter(name => name.endsWith('.json')).map(name => join(dir, name))

const readWritten = (path: string): Written => new Map([...fields(parse(path))].map(([id, value]) => {
  const tooltip = tooltipFrom(value)
  if (!tooltip) throw new Error(`${path}: ${id} isn't a tooltip`)
  return [id, tooltip]
}))

const linesOf = (lines: Line[]): string[] | undefined => lines.length ? lines.map(({ line }) => line) : undefined

const kinFrom = (value: unknown): Kin | undefined => {
  if (typeof value === 'string') return { id: value, swap: [], drop: [] }
  const found = fields(value), id = found.get('id'), purpose = found.get('purpose')
  return typeof id === 'string' ? {
    id, ...typeof purpose === 'string' ? { purpose } : {}, numbers: texts(found.get('numbers')), use: texts(found.get('use')),
    swap: all(found.get('swap'), texts) ?? [], drop: texts(found.get('drop')) ?? [],
  } : undefined
}

const kinOf = (mod: string): Map<string, Kin[]> => {
  const path = join(KIN, `${mod}.json`)
  return new Map([...fields(existsSync(path) ? parse(path) : undefined)].map(([id, others]) => [id, all(others, kinFrom) ?? []]))
}

const noteOf = (mod: string, [id, { purpose, numbers, use, changes }]: [string, Tooltip]): Note =>
  ({ items: [`${mod}:${id}`], purpose: purpose.line, numbers: linesOf(numbers), use: linesOf(use), changes: linesOf(changes) })

const kinNote = (mod: string, note: Note, { id, purpose, numbers, use, swap, drop }: Kin): Note => {
  const say = (line: string) => swap.reduce((text, [from = '', to = '']) => text.replaceAll(from, to), line)
  const kept = (lines: string[] | undefined) => {
    const left = lines?.filter(line => !drop.some(start => line.startsWith(start))).map(say)
    return left?.length ? left : undefined
  }
  return {
    items: [id.includes(':') ? id : `${mod}:${id}`], purpose: purpose ?? say(note.purpose),
    numbers: numbers ? kept(numbers) : kept(note.numbers), use: use ?? kept(note.use), changes: use ? undefined : kept(note.changes),
  }
}

// Items that say the same share a note.
export const notesOf = (mod: string, written: Written): Note[] => {
  const kin = kinOf(mod)
  const notes = [...written].flatMap(entry => {
    const note = noteOf(mod, entry)
    return [note, ...(kin.get(entry[0]) ?? []).map(other => kinNote(mod, note, other))]
  })
  const alike = Map.groupBy(notes, ({ items, ...rest }) => JSON.stringify(rest))
  return [...alike.values()].flatMap(([first, ...others]) => first ? [{ ...first, items: [first, ...others].flatMap(({ items }) => items) }] : [])
}

const itemsIn = (path: string): string[] =>
  (all(fields(parse(path)).get('notes'), note => texts(fields(note).get('items'))) ?? []).flat()

const save = (path: string, value: unknown) => writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)

const collect = (results: string) => {
  for (const mod of readdirSync(results).filter(name => MOD.test(name))) {
    const batches = jsonIn(join(results, mod)).map(readWritten)
    const written = new Map(batches.flatMap(batch => [...batch]).sort(([a], [b]) => a.localeCompare(b)))
    if (written.size) save(join(WRITTEN, `${mod}.json`), Object.fromEntries(written))
  }
}

const publish = () => {
  const ours = jsonIn(WRITTEN).map(path => ({ mod: path.slice(WRITTEN.length + 1, -'.json'.length), written: readWritten(path) }))
  // A note written by hand wins, since the game takes one for each item.
  const byHand = new Set(jsonIn(NOTES).filter(path => !ours.some(({ mod }) => path === join(NOTES, `${mod}.json`))).flatMap(itemsIn))
  for (const { mod, written } of ours) {
    const kept = new Map([...written].filter(([id]) => !byHand.has(`${mod}:${id}`)))
    save(join(NOTES, `${mod}.json`), { notes: notesOf(mod, kept) })
    console.log(`${mod}: ${kept.size} items${kept.size < written.size ? `, ${written.size - kept.size} already written by hand` : ''}`)
  }
}

if (import.meta.main) {
  const [results] = process.argv.slice(2)
  mkdirSync(WRITTEN, { recursive: true })
  if (results && existsSync(results)) collect(results)
  publish()
}
