// Has Haiku write a mod's tooltips from its code, several batches at once:
//   node tools/item-facts/haiku.ts <mod> <folder of decompiled code> <results folder> [--dry] [first,item,ids]
// The code folder also needs vanilla/, with Minecraft's own code. --dry shows what each batch would get, and uses nothing.
// AT_ONCE is how many run together, and RISE how many points of the plan's session it may use. Finished batches are
// skipped, so running it again does what's left. Then notes.ts puts the results in the pack.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { batches } from './batch.ts'
import type { Batch } from './batch.ts'
import { catalog } from './catalog.ts'
import { claude, readUsage } from './claude.ts'
import { readDocs } from './files.ts'
import { focusFor } from './focus.ts'
import { library, vanillaParents } from './library.ts'
import type { Doc, Library } from './library.ts'
import { keyHandlers, missingCode, settingsFor } from './missing.ts'
import { textsAbout } from './names.ts'
import { withOwners } from './owners.ts'
import { needOf, usesOf } from './parts.ts'
import { parseJson } from './reply.ts'
import { askForTooltips, keysOf, tooltipDigest, tooltipFrom, tooltipTask } from './tooltip.ts'
import type { Tooltip } from './tooltip.ts'
import { codeOf, promptFor } from './whole.ts'

type Prompt = { batch: Batch; system: string; ask: string; shown: Doc[]; left: number }
type Checked = { files: Map<string, Tooltip>; wrong: string[] }

const HERE = import.meta.dirname
const PACK = join(HERE, '../..')
const PROMPT_CHARS = 115_000
const CONFIG_CHARS = 16_000
const MORE_CODE_CHARS = 40_000
// Minecraft's classes that the items' extend, like TNT's fuse.
const PARENTS = { from: 12, most: 3, chars: 9_000 }
const MOST_WEEK = 90
const CHECK_MS = 30_000

const [mod = '', source = '', results = '', ...options] = process.argv.slice(2)
const dry = options.includes('--dry')
const wanted = options.find(option => !option.startsWith('--'))?.split(',')
const out = resolve(results, mod), work = join(tmpdir(), 'item-facts', mod)

const nameOf = ({ path }: Doc): string => path.split('/').at(-1)?.replace('.java', '') ?? path
const chars = (docs: Doc[]): number => docs.reduce((sum, doc) => sum + codeOf(doc).length, 0)

const pack = [
  { from: '../ultracube-tweaks/src/main/java', to: 'java' }, { from: '../projectfe/src/main/java', to: 'java' },
  { from: 'kubejs', to: 'kubejs' }, { from: 'config', to: 'config' },
].flatMap(({ from, to }) => readDocs(join(PACK, from), `pack/${to}/`))
  // Tooltips already written aren't evidence for new ones.
  .filter(({ path }) => !path.includes('/item_notes/'))
const minecraft = readDocs(resolve(source, '../vanilla'), 'vanilla/').filter(({ path }) => path.endsWith('.java'))
const lib = library(readDocs(resolve(source)), pack)
const byName = new Map(minecraft.map(doc => [nameOf(doc), doc]))
const everything: Library = { ...lib, docs: [...lib.docs, ...minecraft], vanilla: byName }
const uses = usesOf(lib), keys = keysOf(lib, mod)

// The code only shows defaults, which the pack often changes.
const config = pack.filter(({ path }) => path.startsWith('pack/config/') && path.toLowerCase().includes(mod))
  .map(({ path, text }) => `--- ${path}\n${text.split('\n').filter(line => line.trim() && !line.trim().startsWith('#')).join('\n')}`)
  .join('\n').slice(0, CONFIG_CHARS)

const fit = (docs: Doc[], room: number): Doc[] => docs.reduce<{ kept: Doc[]; left: number }>(({ kept, left }, doc) => {
  const size = codeOf(doc).length
  return size > left ? { kept, left } : { kept: [...kept, doc], left: left - size }
}, { kept: [], left: room }).kept

const section = (intro: string, text: string): string => text ? `\n\n${intro}\n${text}` : ''

const promptOf = (batch: Batch): Prompt => {
  const own = textsAbout(lib, batch.map(({ id }) => id))
  const messages = (code: string) => askForTooltips(lib, mod, batch, code, own, keys).map(({ content }) => content)
  const room = PROMPT_CHARS - config.length - messages('').reduce((sum, { length }) => sum + length, 0)
  const docs = focusFor(lib, mod, batch) ?? needOf(lib, uses, batch, room / 0.4).docs
  const parents = [...new Set(docs.slice(0, PARENTS.from).flatMap(doc => vanillaParents(everything, doc)))]
    .filter(doc => codeOf(doc).length < PARENTS.chars).slice(0, PARENTS.most)
  const kept = fit(docs, room - chars(parents)), shown = [...parents, ...kept, ...keyHandlers(lib, kept)]
  const [system = '', ask = ''] = messages([
    promptFor(shown),
    section('The settings this code reads, with their defaults:', settingsFor(lib, kept)),
    section("What this pack sets the mod's config to. These are the real values in game, so use them instead of any default in the code, and leave out anything they turn off (0 or false):", config),
  ].join(''))
  return { batch, system, ask, shown, left: docs.length - kept.length }
}

const check = (batch: Batch, notes: string): Checked => {
  const task = tooltipTask({ ...everything, classes: lib.classes }, batch, keys)
  const read = task.names.map(name => {
    const path = join(notes, `${name}.json`)
    return { name, written: existsSync(path), tooltip: existsSync(path) ? tooltipFrom(parseJson(readFileSync(path, 'utf8'))) : undefined }
  })
  const files = new Map(read.flatMap(({ name, tooltip }) => tooltip ? [[name, tooltip]] : []))
  const unread = read.filter(({ tooltip }) => !tooltip)
    .map(({ name, written }) => written ? `notes/${name}.json can't be read. It has to be JSON like ${task.shape}` : `Still to write: notes/${name}.json`)
  return { files, wrong: [...unread, ...task.problems(files)] }
}

const again = ({ files, wrong }: Checked, more: string, review: string): string => [
  `The notes are already written:\n${[...files].map(([name, tooltip]) => `=== notes/${name}.json\n${JSON.stringify(tooltip, null, 1)}`).join('\n')}`,
  ...more ? [`<more_code>\nThis was missing when they were written. Use it to settle what's under "unsure", take off what it settles, and add or correct the lines it changes.\n${more}\n</more_code>`] : [],
  ...review ? [`Someone else wrote them, and may have misread the code. ${review}\n\nWork each number and condition out again from the code before you look at whether the line agrees.`] : [],
  'Read a note before you Edit it, and change only what needs it.',
  ...wrong.length ? [`To fix:\n${wrong.map(problem => `- ${problem}`).join('\n')}`] : [],
].join('\n\n')

const { say, stop, running } = claude()

const write = async ({ batch, system, ask, shown }: Prompt, name: string) => {
  const started = Date.now(), folder = join(work, name), notes = join(folder, 'notes'), log = join(out, `${name}.log.jsonl`)
  rmSync(folder, { recursive: true, force: true })
  mkdirSync(notes, { recursive: true })
  const where = `${ask}\n\nYour working folder is ${folder}, and there is nothing in it but notes/.`
  const talk = (input: string) => say({ folder, system, input, log })
  const first = await talk(where), draft = check(batch, notes)
  const more = missingCode(lib, byName, [...draft.files.values()].flatMap(({ unsure }) => unsure), shown, MORE_CODE_CHARS)
  // Someone new rereads them, with the same code and none of the first one's reasoning.
  const { review } = tooltipTask(everything, batch, keys)
  const second = await talk(`${where}\n\n${again(draft, more.text, review)}`), reread = check(batch, notes)
  const third = reread.wrong.length ? [await talk(`${where}\n\n${again(reread, more.text, '')}`)] : []
  const { files, wrong } = check(batch, notes), said = [first, second, ...third]
  writeFileSync(join(out, `${name}.json`), JSON.stringify(Object.fromEntries(files), null, 1))
  const cost = said.reduce((sum, { cost }) => sum + cost, 0)
  const peaks = said.map(({ peak, cut }) => `${Math.round(peak / 1000)}k${cut ? ' cut short' : ''}`).join(', ')
  console.log(`## ${name}: ${Math.round((Date.now() - started) / 1000)} s, ${peaks}, $${cost.toFixed(3)}\n${tooltipDigest(files)}\n${wrong.map(problem => `  still wrong: ${problem}`).join('\n')}`)
}

const chosen = readFileSync(join(HERE, 'items', `${mod}.txt`), 'utf8').split('\n')
const queue = batches(catalog(lib, mod).map(item => withOwners(lib, item)).filter(({ id }) => chosen.includes(id)))
  .flatMap(batch => batch[0] ? [{ batch, name: batch[0].id }] : [])
  .filter(({ name }) => (!wanted || wanted.includes(name)) && (dry || !existsSync(join(out, `${name}.json`))))

if (dry) {
  for (const { batch, name } of queue) {
    const { system, ask, shown, left } = promptOf(batch)
    console.log(`${name}: ${batch.length} items, ${Math.round((system.length + ask.length) / 1000)}k characters, left out ${left}\n  ${shown.map(nameOf).join(' ')}`)
  }
} else {
  mkdirSync(out, { recursive: true })
  const start = await readUsage(), rise = Number(process.env['RISE'] ?? 30)
  console.log(`${queue.length} batches, ${start.session}% of the session and ${start.week}% of the week used`)
  const end = () => {
    queue.length = 0
    stop()
  }
  // Checked on a timer, since every batch may already be running.
  const watch = setInterval(async () => {
    const { session, week } = await readUsage()
    console.log(`-- ${session}% of the session, ${week}% of the week, ${running()} running`)
    if (session >= start.session + rise || week >= MOST_WEEK) end()
  }, CHECK_MS)
  const worker = async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      try {
        await write(promptOf(next.batch), next.name)
      } catch (error) {
        console.log(`FAILED ${next.name}: ${String(error).slice(0, 300)}`)
        if (/usage limit|session limit|weekly limit/i.test(String(error))) end()
      }
    }
  }
  await Promise.all(Array.from({ length: Number(process.env['AT_ONCE'] ?? 3) }, worker))
  clearInterval(watch)
}
