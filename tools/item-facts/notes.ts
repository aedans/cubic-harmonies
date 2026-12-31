// Turns the tooltips Haiku wrote into the pack's item notes: node tools/item-facts/notes.ts [results folder]
// Each mod's are kept in written/<mod>.json with the code that proves them, and go to the game without it.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { all, fields, texts } from './reply.ts'
import { tooltipFrom } from './tooltip.ts'
import type { Line, Tooltip } from './tooltip.ts'

type Written = Map<string, Tooltip>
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

const kinOf = (mod: string): Map<string, string[]> => {
  const path = join(KIN, `${mod}.json`)
  return new Map([...fields(existsSync(path) ? parse(path) : undefined)].map(([id, others]) => [id, texts(others) ?? []]))
}

const noteOf = (mod: string, kin: Map<string, string[]>, [id, { purpose, numbers, use, changes }]: [string, Tooltip]): Note =>
  ({ items: [id, ...kin.get(id) ?? []].map(item => `${mod}:${item}`), purpose: purpose.line, numbers: linesOf(numbers), use: linesOf(use), changes: linesOf(changes) })

// Items that say the same share a note.
export const notesOf = (mod: string, written: Written): Note[] => {
  const kin = kinOf(mod)
  const alike = Map.groupBy([...written].map(entry => noteOf(mod, kin, entry)), ({ items, ...rest }) => JSON.stringify(rest))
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
