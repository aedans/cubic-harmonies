// Turns a batch's facts into tooltips, by the rules in docs/DESIGN.md.
import type { Message } from '../local-model/index.ts'
import type { Batch } from './batch.ts'
import { WORKING } from './agent.ts'
import type { Files, Task } from './agent.ts'
import type { Verified } from './evidence.ts'
import type { FactFile } from './facts.ts'
import { fields, texts } from './reply.ts'

export type Draft = { purpose: string; numbers: string[]; use: string[]; changes: string[] }
// What there is to write a batch's tooltips from. Keys are the IDs of the mod's key bindings.
export type Material = { batch: Batch; facts: Files<FactFile>; verified: Verified[]; ownText: string; keys: string[] }
// What a check found wrong with a line.
type Doubt = { items: string[]; line: string; working: string; fix: string }
type Limit = { part: 'numbers' | 'use' | 'changes'; most: number }

const MAX_LINE = 90
const LIMITS: Limit[] = [{ part: 'numbers', most: 1 }, { part: 'use', most: 4 }, { part: 'changes', most: 2 }]

const SHAPE = '{"purpose":"...","numbers":["..."],"use":["..."],"changes":["..."]}'

const RULES = `You write item tooltips for a Minecraft modpack. The reader has never used the mod, is holding the item, and wants to know what it's for and how to use it. You get facts about a few similar items and write each one's tooltip.

<how_to_work>
${WORKING}
The facts are already collected, so read code only to settle something they leave unclear.
There is a note for each item, named after its ID, which is its tooltip. Each is ${SHAPE}.
</how_to_work>

<parts>
- purpose: what the item does for the player, in one short line. Always shown.
- numbers: the one range, speed or capacity a player plans around, or [].
- use: up to 4 lines on how to get it working, in the order a player needs them: what it needs, keys and clicks, what it does inside other blocks. How it works comes before what comes out of it.
- changes: behavior that would surprise someone who knows the original mod, from facts marked (pack). For most items this is [].
</parts>

<choosing_lines>
Write a line only if a player would do something differently after reading it. Two or three lines after the purpose are enough for most items, and a short tooltip gets read. Skip what the screen or the name already shows, how the block breaks or glows, rare cases, and anything that's off by default. Every line comes from a fact, with the same keys, numbers and conditions. Nothing listed under <unsure> gets into a tooltip, not even reworded: leave out any line that would be wrong if the doubt turned out right.
</choosing_lines>

<similar_items>
Players compare these items. Where two do the same thing, their lines are the same word for word, and where only a number or name differs, only that changes. Each tooltip still makes sense alone. The purpose says what sets its item apart.
</similar_items>

<style>
- Under ${MAX_LINE} characters a line, with no full stop at the end and no markdown
- Start with a verb where it fits
- Everyday words, about what the player sees and does. Not how the machine works inside: no pushes, sales, buffers, ticks, banking or "that tick's"
- No amounts of FE or EMC that something costs. "Needs FE to burn EMC" is enough
- Numerals for amounts, and seconds instead of ticks
- A key is its ID in braces, from the list of keys: {key.example.mode}. The game shows it with any Shift or Ctrl that's part of the binding, so add "Shift" only when the facts say to hold it as well
</style>

<examples>
<example>
Facts:
- [battery_box] effect: Gives FE from the battery inside it to blocks on all six sides.
- [battery_box] number: It has one slot, which takes only batteries.
- [battery_box] control: Right-click opens a screen to put a battery in, order the sides and cap its FE/t.
- [battery_box] control: Sneak and right-click with an empty hand takes the battery out.
- [battery_box] (pack) requirement: It stops giving FE while it has a redstone signal, but still charges.
- [battery_box] placed: A comparator reads how full the battery is.
- [battery_box] effect: It drops itself and its battery when broken with a pickaxe.
notes/battery_box.json:
{"purpose":"Holds a battery and powers the blocks beside it","numbers":[],"use":["Use it to add a battery, set which sides go first, or limit its FE/t","Sneak-use with an empty hand to take the battery","Redstone stops it giving FE, but not charging","A comparator reads its charge"],"changes":[]}
The slot and the drops are left out: the screen shows one, and players expect the other.
</example>
<example>
Facts:
- [dipole_coil, octupole_coil] effect: Collects harmonics that The Cube gives off, into any inventory beside it.
- [dipole_coil, octupole_coil] number: Works within 6 blocks of The Cube.
- [dipole_coil] requirement: Only collects on one of The Cube's axes, with a coil at the same distance on the opposite side.
- [octupole_coil] requirement: Only collects on a diagonal towards one of The Cube's corners, with a coil at all eight corners.
notes/dipole_coil.json:
{"purpose":"Collects dipoles from The Cube, within 6 blocks","numbers":[],"use":["Goes on one of The Cube's axes, with a coil at the same distance on the opposite side"],"changes":[]}
notes/octupole_coil.json:
{"purpose":"Collects octupoles from The Cube, within 6 blocks","numbers":[],"use":["Goes on a diagonal towards one of The Cube's corners. All eight corners need a coil"],"changes":[]}
The range is already in the purpose, so numbers is empty.
</example>
</examples>`

const factLine = ({ kind, items, text, from }: Verified) => `- [${items.join(', ')}] ${from === 'pack' ? '(pack) ' : ''}${kind}: ${text}`

const material = ({ batch, facts, verified, ownText, keys }: Material): string => [
  `<items>\n${batch.map(({ id, name }) => `${id}, "${name}": ${facts.get(id)?.purpose ?? ''}`).join('\n')}\n</items>`,
  `<facts>\n${verified.map(factLine).join('\n')}\n</facts>`,
  `<unsure>\nWhat reading the code didn't settle.\n${[...facts.values()].flatMap(({ unsure }) => unsure).map(text => `- ${text}`).join('\n') || 'nothing'}\n</unsure>`,
  `<existing_text>\nWhat the mod itself says about them. Don't repeat it.\n${ownText}\n</existing_text>`,
  `<keys>\n${keys.join('\n') || 'none'}\n</keys>`,
].join('\n\n')

export const askForDrafts = (from: Material): Message[] => [
  { role: 'system', content: RULES },
  { role: 'user', content: `${material(from)}\n\nWrite the tooltips: ${from.batch.map(({ id }) => `notes/${id}.json`).join(', ')}` },
]

// Someone else checked the drafts. Shows the code too, since the facts may be what was wrong.
export const askForFixes = (from: Material, code: string, drafts: Files<Draft>, doubtful: Doubt[]): Message[] => [
  { role: 'system', content: RULES },
  {
    role: 'user',
    content: [
      code,
      material(from),
      `The notes are already written:\n${[...drafts].map(([name, draft]) => `=== notes/${name}.json\n${JSON.stringify(draft, null, 1)}`).join('\n')}`,
      `A checker compared every line with the code, and doubts these:\n${doubtful.map(({ items, line, working, fix }) =>
        `- [${items.join(', ')}] "${line}"\n  ${fix ? `It says: ${fix}\n  ` : ''}Its reasons: ${working}`).join('\n')}`,
      'Read the code each one is about. If the checker is right, correct the line in every note that has it, or drop it if what\'s left isn\'t worth saying. If the code shows the line is right after all, keep it, reworded if it was easy to misread. Leave the other lines as they are, word for word.',
    ].join('\n\n'),
  },
]

export const draftFrom = (value: unknown): Draft | undefined => {
  const found = fields(value)
  const purpose = found.get('purpose')
  const numbers = texts(found.get('numbers')), use = texts(found.get('use')), changes = texts(found.get('changes'))
  return typeof purpose === 'string' && numbers && use && changes ? { purpose, numbers, use, changes } : undefined
}

export const linesOf = ({ purpose, numbers, use, changes }: Draft): string[] => [purpose, ...numbers, ...use, ...changes]

// A key written as a letter, like "Press C to" or "the Mode key (G)".
const KEY_LETTER = /\b(press|hold|sneak \+) [A-Z]\b|\([A-Z]\)/i

const lineProblems = (line: string, keys: string[]): string[] => [
  ...[...line.matchAll(/\{([^}]*)\}/g)].flatMap(([, key = '']) => keys.includes(key) ? [] : [`there is no key ${key}`]),
  ...KEY_LETTER.test(line) ? [`names a key by its letter: "${line}"`] : [],
  ...line.length > MAX_LINE ? [`too long: "${line}"`] : [],
]

const REVIEW = `For each one:
- Would a new player know what the item is for from its first line?
- Does every line come from a fact, and change what a player does? Take out the ones that don't.
- Do items that do the same thing use the same words, in the same order?`

export const draftsTask = (batch: Batch, keys: string[]): Task<Draft> => ({
  names: batch.map(({ id }) => id),
  shape: SHAPE,
  parse: draftFrom,
  review: REVIEW,
  problems: files => [
    ...[...new Set([...files.values()].flatMap(linesOf))].flatMap(line => lineProblems(line, keys)),
    ...[...files].flatMap(([name, draft]) => LIMITS.filter(({ part, most }) => draft[part].length > most).map(({ part, most }) => `${name}: ${part} has over ${most} lines`)),
  ],
})
