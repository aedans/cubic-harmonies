// Hides the descriptions that notes replace, by setting them to nothing in the pack's language files:
//   node tools/item-facts/hide.ts <folder of decompiled code> <mod> [its folder in there]
// ultracube-tweaks drops the rows that leaves empty, for items with a note. Run it after trim.ts and notes.ts.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { readDocs } from './files.ts'
import { library } from './library.ts'
import { ownTexts } from './own.ts'
import { all, fields, parseJson, texts } from './reply.ts'

const PACK = join(import.meta.dirname, '../..')
const NOTES = join(PACK, 'kubejs/assets/cube_tweaks/item_notes')
// Labels, states and warnings that sit with a live value, or show somewhere else as well.
const STAYS = /holdshift|extra_info|transfer|no_target|unstable_container\.(low|medium|high)|scripted_logic|no_whistle|last_edit|production|feeding|warning|jewelcrafting|^pedestal\.|^gem\./

// Oritech writes all its addons' text in one class, but shows each on only one of them.
const ONE_EACH = /^tooltip\.oritech\.(addon_(?!boiler)\w+_desc|processing_addon_desc)$/

const [code = '', mod = '', folder = mod] = process.argv.slice(2)
const read = (path: string): unknown => existsSync(path) ? parseJson(readFileSync(path, 'utf8')) : undefined

const noted = new Set(readdirSync(NOTES).flatMap(name => all(fields(read(join(NOTES, name))).get('notes'), note => texts(fields(note).get('items'))) ?? []).flat())
// Nobody sees the text of items the pack removes.
const removed = ['no_duplicates', 'unobtainable'].flatMap(name => readFileSync(join(PACK, `kubejs/startup_scripts/${name}.js`), 'utf8').match(/(?<=')\w+:\w+(?=')/g) ?? [])
const covered = new Set([...noted, ...removed])
const file = join(PACK, 'kubejs/assets', mod, 'lang/en_us.json')
const ours = fields(read(file))

const users = Map.groupBy([...ownTexts(library(readDocs(resolve(code, folder)), []), mod)].flatMap(([id, own]) => own.map(({ key, text }) => ({ id, key, text }))), ({ key }) => key)
const found = [...users].filter(([key]) => !STAYS.test(key) && !ours.get(key))
const hidden = found.filter(([key, uses]) => ONE_EACH.test(key) || uses.every(({ id }) => covered.has(`${mod}:${id}`)))
const shared = found.filter(([, uses]) => !hidden.some(([key]) => key === uses[0]?.key) && uses.some(({ id }) => noted.has(`${mod}:${id}`)))

if (hidden.length) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `${JSON.stringify(Object.fromEntries([...ours, ...hidden.map(([key]): [string, string] => [key, ''])]), null, 2)}\n`)
}
console.log(`${mod}: ${hidden.length} hidden`)
for (const [key, uses] of shared) console.log(`  still shown, since some items have no note: ${key} | ${uses.filter(({ id }) => !covered.has(`${mod}:${id}`)).map(({ id }) => id).join(' ')}`)
