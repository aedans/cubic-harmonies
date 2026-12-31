// Has the model try to disprove each line of a batch's drafts, in a new conversation that sees the code but not the
// facts the drafts came from, so it can't repeat their mistakes by trusting them.
import type { Message } from '../local-model/index.ts'
import { WORKING } from './agent.ts'
import type { Files, Task } from './agent.ts'
import type { Batch } from './batch.ts'
import { linesOf } from './draft.ts'
import type { Draft } from './draft.ts'
import type { Fact } from './facts.ts'
import { excerpt } from './library.ts'
import type { Library } from './library.ts'
import { opening } from './look.ts'
import { all, fields, texts } from './reply.ts'

// A line, and the items whose tooltips have it.
export type Claim = { line: string; items: string[] }
export type Verdict = Claim & Judgement
type VerdictKind = (typeof VERDICTS)[number]
type Judgement = { working: string; verdict: VerdictKind; fix: string }
// The model answers with a line's number.
export type Numbered = Judgement & { number: number }

const VERDICTS = ['right', 'wrong', 'unproven'] as const
const NOTE = 'verdicts'
const SHAPE = '[{"line":1,"working":"...","verdict":"right","fix":""}]'

const RULES = `You check tooltip lines for a few similar Minecraft items against the mod's decompiled source. Someone else wrote them, and some are wrong. Try to disprove each one.

${WORKING}

There is one note, "${NOTE}", which is ${SHAPE}, with a verdict for each numbered line.

Each line starts with the items it's shown on, and has to be true of every one of them.

For each line:
- working: take every claim in the line, find the code that decides it, and work it out. Name the code. Do this before the verdict.
- verdict: "right" if the code shows every claim in it, "wrong" if the code contradicts any of them, "unproven" if you couldn't find the code that decides it.
- fix: for a wrong line, what the code really does, for each item if they differ. Otherwise empty.

How to work it out:
- Numbers: put each value into the formula and write out the steps. 2^(1+3) is 2^4 = 16. A server tick runs 20 times a second, so 1 item per tick is 20 a second, and 10 ticks are half a second. 2 health is 1 heart, and 2 food is 1 shank.
- Keys and clicks: find the method that handles it, and what calls that method. use and useOn are right-clicks. A key only works if the item implements the interface that key's handler asks for. A method that changes a value doesn't show which key calls it.
- "Needs", "only", "always", "never", "free" and "any": look for the case that breaks it.
- Where it works: held, hotbar, off hand, Curios slot, worn, or anywhere in the inventory. Check the condition on the slot.
- Dimensions, light, weather and mobs: check exactly what the code tests, not what its name suggests.
- Settings: find the default. A line about something that is off by default is wrong.
- The modpack changes some classes, and those changes win. If the item works through a class on that list, read the change before calling a line right.
- Use only the source you've been shown, never what you remember about the mod.
- Leaving out a detail isn't wrong, unless the line misleads without it. Wording and style aren't your job.`

const REVIEW = 'Is every working followed from the code, with its numbers worked out, and does each verdict match its working?'

// Lines that items share are checked once.
export const claimsOf = (drafts: Files<Draft>): Claim[] =>
  [...Map.groupBy([...drafts].flatMap(([id, draft]) => linesOf(draft).map(line => ({ line, id }))), ({ line }) => line)]
    .map(([line, found]) => ({ line, items: found.map(({ id }) => id) }))

const isSame = (a: Claim, b: Claim) => a.line === b.line && b.items.every(id => a.items.includes(id))

// The claims that a check hasn't already found right.
export const unchecked = (claims: Claim[], held: Claim[]): Claim[] => claims.filter(claim => !held.some(other => isSame(other, claim)))

export const askForVerdicts = (lib: Library, mod: string, batch: Batch, facts: Fact[], claims: Claim[]): Message[] => [
  { role: 'system', content: RULES },
  {
    role: 'user',
    content: [
      opening(lib, mod, batch),
      `Other code that may matter:\n${[...new Set(facts.map(({ file, quote }) => excerpt(lib, file, quote)))].filter(text => text !== '').join('\n\n')}`,
      `Lines to check:\n${claims.map(({ line, items }, index) => `${index + 1}. [${items.join(', ')}] ${line}`).join('\n')}`,
    ].join('\n\n'),
  },
]

const judgement = (value: unknown): Judgement | undefined => {
  const found = fields(value)
  const working = found.get('working'), fix = found.get('fix')
  const verdict = VERDICTS.find(name => name === found.get('verdict'))
  return verdict && typeof working === 'string' && typeof fix === 'string' ? { working, verdict, fix } : undefined
}

const numbered = (value: unknown): Numbered | undefined => {
  const number = fields(value).get('line'), judged = judgement(value)
  return typeof number === 'number' && judged ? { ...judged, number } : undefined
}

export const verdictFrom = (value: unknown): Verdict | undefined => {
  const found = fields(value)
  const line = found.get('line'), items = texts(found.get('items')), judged = judgement(value)
  return typeof line === 'string' && items && judged ? { line, items, ...judged } : undefined
}

export const verdictsTask = (claims: Claim[]): Task<Numbered[]> => ({
  names: [NOTE],
  shape: SHAPE,
  parse: value => all(value, numbered),
  review: REVIEW,
  problems: files => {
    const judged = files.get(NOTE)?.map(({ number }) => number)
    return judged ? claims.flatMap((_, index) => judged.includes(index + 1) ? [] : [`line ${index + 1} has no verdict`]) : []
  },
})

// A line without a verdict hasn't been shown to be right.
export const verdictsOn = (claims: Claim[], files: Files<Numbered[]>): Verdict[] => claims.map((claim, index) => {
  const judged = files.get(NOTE)?.find(({ number }) => number === index + 1)
  return { ...claim, working: judged?.working ?? 'never judged', verdict: judged?.verdict ?? 'unproven', fix: judged?.fix ?? '' }
})

export const doubts = (verdicts: Verdict[]): Verdict[] => verdicts.filter(({ verdict }) => verdict !== 'right')

// Leaves out the lines that were never shown to be right. The purpose stays, since an item needs one, and the digest
// flags it.
export const withoutDoubts = (id: string, draft: Draft, doubtful: Verdict[]): Draft => {
  const keep = (lines: string[]) => lines.filter(line => !doubtful.some(doubt => doubt.line === line && doubt.items.includes(id)))
  return { ...draft, numbers: keep(draft.numbers), use: keep(draft.use), changes: keep(draft.changes) }
}
