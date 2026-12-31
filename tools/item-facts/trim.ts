// Cuts written tooltips to the lines worth reading, and folds in what the mod's own text says, so it can be hidden:
//   node tools/item-facts/trim.ts <folder of decompiled code> <mod> [its folder in there]
// Haiku only picks lines, and adds ones from the mod's text. It can't reword a line that was checked against the code.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { ask } from './claude.ts'
import { readDocs } from './files.ts'
import { library } from './library.ts'
import { ownTexts } from './own.ts'
import type { Own } from './own.ts'
import { fields, parseJson, texts } from './reply.ts'
import { tooltipFrom } from './tooltip.ts'
import type { Line, Tooltip } from './tooltip.ts'

type Entry = { id: string; tooltip: Tooltip; own: Own[] }
type Pick = { keep: string[]; add: string[] }
type Numbered = { label: string; line: Line; part: 'numbers' | 'use' | 'changes' }

const HERE = import.meta.dirname
const TOGETHER = 12
const MOST_LINE = 90
const MOST_DETAILS = 5
const TRIES = 2

const SYSTEM = `You cut Minecraft item tooltips down to what's worth reading. Each item has a purpose, which always stays, and labeled lines: N is a number shown under the purpose, U is how to use it and C is what this modpack changes, both shown while Shift is held. Some items also have M, what the mod's own tooltip says. That will be hidden, so anything useful that only M says has to be added.

Reply with only JSON, with every item: {"<id>":{"keep":["N1","U3","U1"],"add":["..."]}}
- keep: the lines to show, best order first. At most ${MOST_DETAILS} of U, C and added lines together, and 2 to 4 is better. N lines don't count, and always stay unless they're an FE price or the purpose already gives the number.
- add: usually []. A short line for something useful in M that neither the purpose nor any labeled line says. Say only what M says, in plain words, under ${MOST_LINE} characters, with no full stop. Skip jokes, flavor and text about keys to hold for more information.

First find the line a player needs to make the item do its job: the click, key, or block it goes with. It comes first and is never dropped. Then keep what else it takes to get it working, or would surprise a new player: what it needs beside it, how to link it, where it has to be worn or held, conditions that stop it, what destroys items, limits.
Drop:
- what the purpose or another kept line already says
- what a player tries anyway or sees on its screen: placing a block normally, "Right-click to open it", which slot is which, what each button does
- how much FE or EMC anything costs or how big its FE buffer is, since prices are shown separately
- comparisons with the original mod that don't change how to use it
- rare cases, piglins, breaking it, and what happens when it runs out of power

Items with the same line should agree on whether to keep it.`

const [code = '', mod = '', folder = mod] = process.argv.slice(2)
const file = join(HERE, 'written', `${mod}.json`)

const numbered = ({ tooltip }: Entry): Numbered[] => [
  ...tooltip.numbers.map((line, index): Numbered => ({ label: `N${index + 1}`, line, part: 'numbers' })),
  ...tooltip.use.map((line, index): Numbered => ({ label: `U${index + 1}`, line, part: 'use' })),
  ...tooltip.changes.map((line, index): Numbered => ({ label: `C${index + 1}`, line, part: 'changes' })),
]

const shown = (entry: Entry): string => [
  `=== ${entry.id}`, `purpose: ${entry.tooltip.purpose.line}`,
  ...numbered(entry).map(({ label, line }) => `${label}: ${line.line}`),
  ...entry.own.map(({ text }) => `M: ${text.replace(/§./g, '').replace(/\s+/g, ' ')}`),
].join('\n')

const picksFrom = (text: string): Map<string, Pick> => new Map([...fields(parseJson(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)))].flatMap(([id, value]) => {
  const keep = texts(fields(value).get('keep')), add = texts(fields(value).get('add'))
  return keep && add ? [[id, { keep, add }]] : []
}))

const problems = (entry: Entry, pick: Pick | undefined): string[] => {
  if (!pick) return [`${entry.id}: missing`]
  const lines = new Map(numbered(entry).map(({ label, part }) => [label, part]))
  const lineOf = new Map(numbered(entry).map(({ label, line }) => [label, line.line]))
  const details = pick.keep.filter(label => lines.get(label) !== 'numbers').length + pick.add.length
  return [
    ...pick.keep.filter(label => !lines.has(label)).map(label => `${entry.id}: there is no ${label}`),
    ...details > MOST_DETAILS ? [`${entry.id}: ${details} lines under Shift, over ${MOST_DETAILS}`] : [],
    ...pick.add.filter(line => line.length > MOST_LINE).map(line => `${entry.id}: too long: "${line}"`),
    ...[...lines].filter(([label, part]) => part === 'numbers' && !pick.keep.includes(label) && !/\bFE\b/.test(lineOf.get(label) ?? ''))
      .map(([label]) => `${entry.id}: ${label} was dropped, and isn't an FE price`),
    ...pick.add.length && !entry.own.length ? [`${entry.id}: has no M, so nothing to add`] : [],
  ]
}

const trimmed = (entry: Entry, { keep, add }: Pick): Tooltip => {
  const lines = new Map(numbered(entry).map(line => [line.label, line]))
  const kept = [...new Set(keep)].flatMap(label => lines.get(label) ?? [])
  const of = (part: Numbered['part']) => kept.filter(line => line.part === part).map(({ line }) => line)
  const proof = entry.own.map(({ key, text }) => ({ file: 'en_us.json', quote: `"${key}": ${JSON.stringify(text)}` }))
  return { ...entry.tooltip, numbers: of('numbers'), use: [...of('use'), ...add.map(line => ({ line, proof }))], changes: of('changes') }
}

const pickFor = async (entries: Entry[]): Promise<Map<string, Pick>> => {
  const input = entries.map(shown).join('\n\n')
  let wrong: string[] = []
  for (let attempt = 0; attempt < TRIES; attempt++) {
    const { text, cost } = await ask(SYSTEM, wrong.length ? `${input}\n\nLast time these were wrong:\n${wrong.join('\n')}` : input)
    const picks = picksFrom(text)
    wrong = entries.flatMap(entry => problems(entry, picks.get(entry.id)))
    console.log(`${mod} ${entries[0]?.id}: $${cost.toFixed(3)}${wrong.length ? `, wrong: ${wrong.join('; ')}` : ''}`)
    // Items that are still wrong keep all their lines.
    if (!wrong.length || attempt === TRIES - 1) return new Map([...picks].filter(([id]) => !wrong.some(problem => problem.startsWith(`${id}:`))))
  }
  return new Map()
}

const own = ownTexts(library(readDocs(resolve(code, folder)), []), mod)
const entries = [...fields(parseJson(readFileSync(file, 'utf8')))].flatMap(([id, value]): Entry[] => {
  const tooltip = tooltipFrom(value)
  return tooltip ? [{ id, tooltip, own: own.get(id) ?? [] }] : []
})
const groups = entries.flatMap((_, index) => index % TOGETHER ? [] : [entries.slice(index, index + TOGETHER)])
const picks = new Map((await Promise.all(groups.map(pickFor))).flatMap(found => [...found]))
const count = (tooltips: Tooltip[]) => tooltips.reduce((sum, { use, changes }) => sum + use.length + changes.length, 0)
const result = entries.map(entry => { const pick = picks.get(entry.id); return { id: entry.id, tooltip: pick ? trimmed(entry, pick) : entry.tooltip } })
mkdirSync(join(HERE, 'written'), { recursive: true })
writeFileSync(file, `${JSON.stringify(Object.fromEntries(result.map(({ id, tooltip }) => [id, tooltip])), null, 2)}\n`)
console.log(`${mod}: ${entries.length} items, ${count(entries.map(({ tooltip }) => tooltip))} lines under Shift cut to ${count(result.map(({ tooltip }) => tooltip))}, ${picks.size} trimmed`)
