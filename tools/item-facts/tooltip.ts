// Writes a batch's tooltips straight from the code, by the rules in docs/DESIGN.md. Each line comes with the code that
// proves it, which is checked and then left out of the game.
import type { Message } from '../local-model/index.ts'
import type { Files, Task } from './agent.ts'
import type { Batch } from './batch.ts'
import { quoteProblem } from './evidence.ts'
import type { Library } from './library.ts'
import { opening } from './look.ts'
import { itemNames, wrongNames } from './names.ts'
import { all, fields, texts } from './reply.ts'

export type Proof = { file: string; quote: string }
export type Line = { line: string; proof: Proof[] }
export type Tooltip = { purpose: Line; numbers: Line[]; use: Line[]; changes: Line[]; unsure: string[] }
type Limit = { part: 'numbers' | 'use' | 'changes'; most: number }

const MAX_LINE = 90
const LIMITS: Limit[] = [{ part: 'numbers', most: 1 }, { part: 'use', most: 8 }, { part: 'changes', most: 2 }]
const LINE = '{"line":"...","proof":[{"file":"...","quote":"..."}]}'
const SHAPE = `{"purpose":${LINE},"numbers":[${LINE}],"use":[${LINE}],"changes":[],"unsure":["..."]}`

const RULES = `You write item tooltips for a Minecraft modpack. The reader has never used the mod, is holding the item, and wants to know what it's for and how to use it. Above is the code that decides what the items do. You're told which few similar items to write about.

<how_to_work>
Everything you need is above, so there is nothing to search. Work out from the code what each item does, then Write its tooltip to notes/<item id>.json. Several can be written at once. Edit changes one. When all are written and right, reply without calling a tool.
Each note is ${SHAPE}. numbers, use and changes are lists of lines, and can be empty.
</how_to_work>

<parts>
- purpose: what the item does for the player, in one short line. Always shown.
- numbers: the one range, speed or capacity a player plans around, or [].
- use: how to get it working, in the order a player needs it: what it needs, keys and clicks, what it does inside other blocks. Two to four lines are enough for most items. Something that has to be set up with other blocks or items can have up to 8, written as steps: what to place, what to connect it to, what to set.
- changes: behavior the modpack's own code (under pack/) causes that would surprise someone who knows the original mod. For most items this is [].
- Name the click the code handles. use, useOn, useItemOn and interact are right-clicks, even when the code calls it a whack or a hit. Only attack and hurt are left-clicks.
- Give speeds in blocks a second (blocks a tick times 20) and times in seconds.
- Never say what a call into Minecraft or NeoForge leads to unless its code is shown. A name or a true/false argument isn't enough: put it under unsure.
- unsure: what a player would want to know that the code above doesn't settle, naming the class or method that's missing. Never guess it, and never put it in a line.
</parts>

<proof>
Every line has the code that shows it's true: the file, and a quote copied exactly, without "..." or changes. One statement is enough. Give two or three when a line combines them.
</proof>

<reading_code>
- Use only the code above, never what you remember about the mod. Versions differ.
- The modpack's mixins change the mod's classes. Write what happens with them applied, and look for the pack's value of every number.
- Check each condition's direction, and combine conditions that limit each other.
- 20 ticks are one second, and code that runs every tick runs 20 times a second. 2 health is one heart, and 2 food is one shank. Work numbers out step by step.
- A slot isn't work being done: a machine with 9 input slots may still do one item at a time.
- A key's control comes from the code that handles the key, and which interface it asks the item for.
- Code elsewhere that checks for an item often gives it its main ability. Account for each place you're shown.
- Say where the item has to be: held, in the hotbar, worn, or anywhere in the inventory.
- Leave out anything a config turns off by default.
</reading_code>

<choosing_lines>
Write a line only if a player would do something differently after reading it. Skip what the screen or the name already shows, how the block breaks or glows, experience, rare cases, crafting recipes, and what the mod's own text already says. The game already shows what things cost in FE and EMC, so leave prices out: "Needs FE to burn EMC" is enough. How much EMC or FE something makes or holds isn't a price.
</choosing_lines>

<similar_items>
Players compare these items. Where two do the same thing, their lines are the same word for word, and where only a number or name differs, only that changes. Each tooltip still makes sense alone. The purpose says what sets its item apart.
</similar_items>

<style>
- Under ${MAX_LINE} characters a line, with no full stop at the end and no markdown
- Start with a verb where it fits
- Everyday words, about what the player sees and does. Not how the machine works inside: no pushes, buffers, ticks or handlers
- Numerals for amounts, and seconds instead of ticks
- Say what the mod's own words mean in play: not "passes on its aspect" but "shows the same color"
- When a player has to type something, one line shows a short, correct example of it
- A key is its ID in braces, from the list of keys: {key.example.mode}. The game shows it with any Shift or Ctrl that's part of the binding, so add "Shift" only when the code asks for it as well
</style>

<examples>
Proof is left out here to keep these short. Yours always has it.
<example>
A block that gives FE from the battery in its one slot to all six sides, opens a screen, loses the battery to a sneak-click with an empty hand, stops while it has a redstone signal but still charges, and reads out to a comparator:
purpose: Holds a battery and powers the blocks beside it
use: Use it to add a battery, set which sides go first, or limit its FE/t
use: Sneak-use with an empty hand to take the battery
use: Redstone stops it giving FE, but not charging
use: A comparator reads its charge
The slot is left out: the screen shows it.
</example>
<example>
Two coils that collect from The Cube within 6 blocks, one on its axes and one on its diagonals:
dipole_coil purpose: Collects dipoles from The Cube, within 6 blocks
dipole_coil use: Goes on one of The Cube's axes, with a coil at the same distance on the opposite side
octupole_coil purpose: Collects octupoles from The Cube, within 6 blocks
octupole_coil use: Goes on a diagonal towards one of The Cube's corners. All eight corners need a coil
The range is already in the purpose, so numbers is empty.
</example>
</examples>`

const REVIEW = `Go back to the code for each line, not to your memory of it:
- Is it true of this exact item, or only of the similar one? Check every number and every word like "doubles" for each.
- Could a player take it to mean more than the code does? Reword it until they can't.
- Is each number worked out with the right unit, with the pack's value if it has one?
- Does each key or click come from the code that handles it, and is each condition the right way round?
- Is the item's main ability there, including what other classes give it?
- Could a new player get it working from these lines alone? If it needs other blocks, do they say which, and what to do with them?
- Would a player do something differently after reading each line? Take out the ones that don't matter.
- Do items that do the same thing use the same words, in the same order?`

const proofFrom = (value: unknown): Proof | undefined => {
  const found = fields(value), file = found.get('file'), quote = found.get('quote')
  return typeof file === 'string' && typeof quote === 'string' ? { file, quote } : undefined
}
const lineFrom = (value: unknown): Line | undefined => {
  const found = fields(value), line = found.get('line'), proof = all(found.get('proof'), proofFrom)
  return typeof line === 'string' && proof ? { line, proof } : undefined
}
export const tooltipFrom = (value: unknown): Tooltip | undefined => {
  const found = fields(value)
  const purpose = lineFrom(found.get('purpose')), unsure = texts(found.get('unsure'))
  const numbers = all(found.get('numbers'), lineFrom), use = all(found.get('use'), lineFrom), changes = all(found.get('changes'), lineFrom)
  return purpose && numbers && use && changes && unsure ? { purpose, numbers, use, changes, unsure } : undefined
}

const linesOf = ({ purpose, numbers, use, changes }: Tooltip): Line[] => [purpose, ...numbers, ...use, ...changes]

// A key written as a letter, like "Press C to" or "the Mode key (G)".
const KEY_LETTER = /\b(press|hold|sneak \+) [A-Z]\b|\([A-Z]\)/i

const lineProblems = (lib: Library, keys: string[], names: string[], { line, proof }: Line): string[] => [
  ...wrongNames(names, line).map(problem => `${problem}: "${line}"`),
  ...[...line.matchAll(/\{([^}]*)\}/g)].flatMap(([, key = '']) => keys.includes(key) ? [] : [`there is no key ${key}`]),
  ...KEY_LETTER.test(line) ? [`names a key by its letter: "${line}"`] : [],
  ...line.length > MAX_LINE ? [`too long: "${line}"`] : [],
  ...proof.length === 0 ? [`has no proof: "${line}"`] : [],
  ...proof.flatMap(({ file, quote }) => {
    const reason = quoteProblem(lib, file, quote)
    return reason === undefined ? [] : [`"${line}": ${reason}. Copy it exactly, or drop the line if nothing shows it.`]
  }),
]

export const keysOf = (lib: Library, mod: string): string[] =>
  [...new Set(lib.docs.filter(({ path }) => path.endsWith('/en_us.json')).flatMap(({ text }) => text.match(/key\.[\w.-]+(?="\s*:)/g) ?? []))].filter(key => key.includes(mod))

export const tooltipTask = (lib: Library, batch: Batch, keys: string[]): Task<Tooltip> => ({
  names: batch.map(({ id }) => id),
  reads: false,
  shape: SHAPE,
  parse: tooltipFrom,
  review: REVIEW,
  problems: files => [...files].flatMap(([name, tooltip]) => [
    ...linesOf(tooltip).flatMap(line => lineProblems(lib, keys, itemNames(lib), line)),
    ...LIMITS.filter(({ part, most }) => tooltip[part].length > most).map(({ part, most }) => `${part} has over ${most} lines`),
  ].map(problem => `${name}: ${problem}`)),
})

// The code comes first and is the same for every batch of its part, so the server keeps it between them.
export const askForTooltips = (lib: Library, mod: string, batch: Batch, code: string, ownText: string, keys: string[]): Message[] => [
  { role: 'system', content: `${code}\n\n${RULES}` },
  { role: 'user', content: [
    opening(lib, mod, batch, true),
    `<existing_text>\nWhat the game's own text says about them. Its tooltips are already shown, so don't repeat those. Screens and manuals are there to learn from, with the code deciding when they disagree.\n${ownText || 'nothing'}\n</existing_text>`,
    `<item_names>\nWhat the mod's items are called. Use these names exactly for any item a player needs. When any of a family works, use the family's name: Klein Star, not Klein Star Ein.\n${itemNames(lib).join(', ').slice(0, 14_000)}\n</item_names>`,
    `<keys>\n${keys.join('\n') || 'none'}\n</keys>`,
    `Write the tooltips: ${batch.map(({ id }) => `notes/${id}.json`).join(', ')}`,
  ].join('\n\n') },
]

const shown = ([id, { purpose, numbers, use, changes, unsure }]: [string, Tooltip]): string[] => [
  `${id}: ${purpose.line}`,
  ...numbers.map(({ line }) => `  # ${line}`),
  ...use.map(({ line }) => `  > ${line}`),
  ...changes.map(({ line }) => `  * ${line}`),
  ...unsure.map(line => `  ? ${line.slice(0, 220)}`),
]
export const tooltipDigest = (files: Files<Tooltip>): string => [...files].flatMap(shown).join('\n')
