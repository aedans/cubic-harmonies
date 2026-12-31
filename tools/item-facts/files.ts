// Reads a mod's files, and keeps each finished item in its own file so a stopped run can carry on.
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import type { Doc } from './library.ts'

const READABLE = /\.(java|js|toml|json5?|cfg)$/
// Of a mod's assets and data, only English text and the loot tables and data maps that decide what things do. The rest is
// recipes, which JEI shows, and models.
const isUseful = (path: string) =>
  !/(^|\/)(assets|data)\//.test(path) || /(^|\/)(lang\/en_us\.json$|loot_table\/|data_maps\/)/.test(path)

// Prefix goes before each path, to tell files from different folders apart.
export const readDocs = (root: string, prefix = ''): Doc[] =>
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && READABLE.test(entry.name))
    .map(entry => join(entry.parentPath, entry.name))
    .filter(path => isUseful(relative(root, path)))
    .sort()
    .map(path => ({ path: `${prefix}${relative(root, path)}`, text: readFileSync(path, 'utf8') }))

const resultFile = (dir: string, id: string) => join(dir, `${id}.json`)

export const isDone = (dir: string, id: string): boolean => existsSync(resultFile(dir, id))

export const load = (dir: string, id: string): string | undefined =>
  isDone(dir, id) ? readFileSync(resultFile(dir, id), 'utf8') : undefined

export const save = (dir: string, id: string, result: unknown): void => {
  mkdirSync(dir, { recursive: true })
  const file = resultFile(dir, id)
  // Renamed into place, so a run stopped halfway through writing doesn't leave half a result.
  writeFileSync(`${file}.part`, `${JSON.stringify(result, null, 2)}\n`)
  renameSync(`${file}.part`, file)
}

export const log = (dir: string, name: string, entry: unknown): void => {
  mkdirSync(dir, { recursive: true })
  appendFileSync(join(dir, `${name}.jsonl`), `${JSON.stringify(entry)}\n`)
}

// A batch's logs, one for each step, oldest first.
export const logs = (dir: string, name: string): { step: string; lines: string[] }[] => {
  if (!existsSync(dir)) return []
  const order = (path: string) => statSync(join(dir, path)).birthtimeMs
  return readdirSync(dir).filter(path => path.startsWith(`${name}.`)).sort((a, b) => order(a) - order(b)).map(path => ({
    step: path.slice(name.length + 1).replace(/\.jsonl$/, ''),
    lines: readFileSync(join(dir, path), 'utf8').split('\n').filter(line => line !== ''),
  }))
}
