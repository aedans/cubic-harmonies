// Takes a batch through its steps, asking the model and saving each step, so a stopped run carries on where it was.
import { chat } from '../local-model/index.ts'
import type { ChatReply, Effort, Message, ModelServer } from '../local-model/index.ts'
import { advance, startAgent } from './agent.ts'
import type { Agent, AgentNext, Files } from './agent.ts'
import type { Batch } from './batch.ts'
import { askForVerdicts, claimsOf, doubts, unchecked, verdictFrom, verdictsOn, verdictsTask, withoutDoubts } from './check.ts'
import type { Claim, Verdict } from './check.ts'
import { digest } from './digest.ts'
import { askForDrafts, askForFixes, draftFrom, draftsTask } from './draft.ts'
import type { Draft, Material } from './draft.ts'
import { checkFacts, forTooltip } from './evidence.ts'
import { allFacts, askForFacts, factFileFrom, factsTask } from './facts.ts'
import type { FactFile } from './facts.ts'
import { load, log, logs, save } from './files.ts'
import { search } from './library.ts'
import type { Library } from './library.ts'
import { opening } from './look.ts'
import { all, fields, parseJson } from './reply.ts'
import { askForTooltips, keysOf, tooltipDigest, tooltipFrom, tooltipTask } from './tooltip.ts'
import { isWriting, TOOLS } from './tools.ts'

// Context is the server's, in tokens. Code is all of the mod's, if every batch starts from it. Out is the mod's results folder. Verify has a second conversation check every line.
export type Run = { server: ModelServer; context: number; lib: Library; mod: string; out: string; verify: boolean; code: string }
// Stop when the server is gone, so nothing else would work either.
export type Failure = { kind: 'failed'; reason: string; stop: boolean }
export type Finished = { kind: 'finished'; note: string } | Failure
// Which conversation this is, for the log.
type Talk = { batch: Batch; step: string }
type Step<T> = { kind: 'ok'; value: T } | Failure

// Qwen's own default. On low it misses code and misreads what it finds.
const EFFORT: Effort = 'high'
// How many times a checker's doubts go back to be fixed.
const ROUNDS = 3

const ok = <T>(value: T): Step<T> => ({ kind: 'ok', value })
const failed = (reason: string, stop: boolean): Failure => ({ kind: 'failed', reason, stop })
const nameOf = (batch: Batch): string => batch[0]?.id ?? ''

// Saved files only count if they cover the batch as it is now.
const filesFrom = <T>(value: unknown, names: string[], parse: (value: unknown) => T | undefined): Files<T> | undefined => {
  const files = new Map([...fields(value)].flatMap(([name, content]): [string, T][] => {
    const parsed = parse(content)
    return parsed === undefined ? [] : [[name, parsed]]
  }))
  return names.every(name => files.has(name)) ? files : undefined
}
const saved = ({ out }: Run, step: string, batch: Batch): unknown => parseJson(load(`${out}${step}/`, nameOf(batch)) ?? '')
const savedFacts = (run: Run, batch: Batch) => filesFrom(saved(run, 'facts', batch), factsTask(run.lib, batch).names, factFileFrom)
const savedDrafts = (run: Run, batch: Batch) => filesFrom(saved(run, 'drafts', batch), batch.map(({ id }) => id), draftFrom)
const savedChecked = (run: Run, batch: Batch) => {
  const found = fields(saved(run, 'checked', batch))
  const drafts = filesFrom(found.get('drafts'), batch.map(({ id }) => id), draftFrom), doubtful = all(found.get('doubtful'), verdictFrom)
  return drafts && doubtful ? { drafts, doubtful } : undefined
}

const brief = (reply: ChatReply): string => {
  if (reply.kind !== 'message') return `${reply.kind}: ${reply.reason.slice(0, 200)}`
  const calls = reply.calls.map(({ name, input }) => {
    const found = fields(parseJson(input))
    return `${name}(${String(found.get('file_path') ?? found.get('pattern') ?? '').split('/').at(-1)})`
  })
  return calls.join(' ') || 'finished'
}

// Logs all of it: what was sent since the last turn, the model's thinking, its calls and its reply.
const say = async ({ server, out }: Run, { batch, step }: Talk, messages: Message[], logged: number, reads: boolean): Promise<ChatReply> => {
  const got = await chat(server, messages, reads ? TOOLS : TOOLS.filter(({ name }) => isWriting({ id: '', name, input: '' })), EFFORT)
  log(`${out}log/`, `${nameOf(batch)}.${step}`, { at: new Date().toISOString(), sent: messages.slice(logged), ...got })
  console.log(`  ${nameOf(batch)} ${step} (${got.seconds} s, ${got.read} read, ${got.written} written) ${brief(got.reply)}`)
  return got.reply
}

const work = async <T>(run: Run, talk: Talk, start: Agent<T>): Promise<Step<Files<T>>> => {
  let next: AgentNext<T> = { kind: 'ask', agent: start }, logged = 0
  while (next.kind === 'ask') {
    const agent: Agent<T> = next.agent
    const reply = await say(run, talk, agent.messages, logged, agent.task.reads !== false)
    // What it said itself is already logged.
    logged = agent.messages.length + (reply.kind === 'message' ? 1 : 0)
    next = advance(agent, reply)
  }
  return next.kind === 'done' ? ok(next.files) : failed(next.reason, next.unreachable)
}

const material = ({ lib, mod }: Run, batch: Batch, facts: Files<FactFile>): Material => {
  const english = { ...lib, docs: lib.docs.filter(doc => doc.path.endsWith('/en_us.json')) }
  const keys = [...new Set(english.docs.flatMap(doc => doc.text.match(/key\.[\w.-]+(?="\s*:)/g) ?? []))].filter(key => key.includes(mod))
  return { batch, facts, verified: forTooltip(checkFacts(lib, allFacts(facts)).verified), ownText: batch.map(({ id }) => search(english, id)).join('\n'), keys }
}

const judge = async (run: Run, batch: Batch, facts: Files<FactFile>, claims: Claim[], round: number): Promise<Step<Verdict[]>> => {
  if (claims.length === 0) return ok([])
  const messages = askForVerdicts(run.lib, run.mod, batch, allFacts(facts), claims)
  const judged = await work(run, { batch, step: `check-${round}` }, startAgent(run.lib, verdictsTask(claims), new Map(), messages, run.context))
  return judged.kind === 'ok' ? ok(verdictsOn(claims, judged.value)) : failed(`not checked: ${judged.reason}`, judged.stop)
}

// A checker's doubts go back to be fixed, and each new or kept line is checked again by a new one. What's still in
// doubt at the end is dropped.
const check = async (run: Run, from: Material, start: Files<Draft>): Promise<Finished> => {
  const { batch, facts, keys } = from
  let drafts = start, held: Claim[] = [], corrected: Verdict[] = []
  for (let round = 0; ; round++) {
    const judged = await judge(run, batch, facts, unchecked(claimsOf(drafts), held), round)
    if (judged.kind === 'failed') return judged
    const doubtful = doubts(judged.value)
    if (doubtful.length === 0 || round === ROUNDS) {
      const final = [...drafts].map(([id, draft]) => [id, withoutDoubts(id, draft, doubtful)])
      save(`${run.out}checked/`, nameOf(batch), { drafts: Object.fromEntries(final), doubtful, corrected })
      return { kind: 'finished', note: `${claimsOf(drafts).length} lines, ${corrected.length} sent back, ${doubtful.length} still in doubt` }
    }
    held = [...held, ...judged.value.filter(({ verdict }) => verdict === 'right')]
    corrected = [...corrected, ...doubtful]
    const messages = askForFixes(from, opening(run.lib, run.mod, batch), drafts, doubtful)
    const fixed = await work(run, { batch, step: `fix-${round}` }, startAgent(run.lib, draftsTask(batch, keys), drafts, messages, run.context))
    if (fixed.kind === 'failed') return fixed
    drafts = fixed.value
  }
}

// What a step saved before, or else what it makes now.
const step = async <T>(run: Run, name: string, batch: Batch, known: Files<T> | undefined, make: () => Promise<Step<Files<T>>>): Promise<Step<Files<T>>> => {
  if (known) return ok(known)
  const made = await make()
  if (made.kind === 'failed') return failed(`no ${name}: ${made.reason}`, made.stop)
  save(`${run.out}${name}/`, nameOf(batch), Object.fromEntries(made.value))
  return made
}

export const runBatch = async (run: Run, batch: Batch): Promise<Finished> => {
  const done = run.verify ? savedChecked(run, batch) : savedDrafts(run, batch)
  if (done) return { kind: 'finished', note: 'already done' }
  const facts = await step(run, 'facts', batch, savedFacts(run, batch), () =>
    work(run, { batch, step: 'facts' }, startAgent(run.lib, factsTask(run.lib, batch), new Map(), askForFacts(run.lib, run.mod, batch, run.code), run.context)))
  if (facts.kind === 'failed') return facts
  const from = material(run, batch, facts.value)
  const drafts = await step(run, 'drafts', batch, savedDrafts(run, batch), () =>
    work(run, { batch, step: 'drafts' }, startAgent(run.lib, draftsTask(batch, from.keys), new Map(), askForDrafts(from), run.context)))
  if (drafts.kind === 'failed') return drafts
  return run.verify
    ? check(run, from, drafts.value)
    : { kind: 'finished', note: `${from.verified.length} facts, ${claimsOf(drafts.value).length} lines` }
}

export const digestBatch = (run: Run, batch: Batch): string => {
  const facts = savedFacts(run, batch), checked = savedChecked(run, batch)
  const drafts = checked?.drafts ?? savedDrafts(run, batch)
  return facts && drafts
    ? digest({
      drafts,
      rejected: checkFacts(run.lib, allFacts(facts)).rejected,
      unsure: [...facts.values()].flatMap(({ unsure }) => unsure),
      ...checked ? { doubtful: checked.doubtful } : {},
    })
    : `${batch.map(({ id }) => id).join(', ')}: not done`
}

// The code it was sent is cut short, since that's all in the mod's source.
const MAX_SENT = 1_500

const turnText = (step: string, value: unknown): string => {
  const entry = fields(value), reply = fields(entry.get('reply'))
  const sent = all(entry.get('sent'), message => String(fields(message).get('content')).slice(0, MAX_SENT)) ?? []
  const calls = all(reply.get('calls'), call => `${fields(call).get('name')} ${fields(call).get('input')}`) ?? []
  return [
    `##### ${step}, ${entry.get('at')}, ${entry.get('seconds')} s, ${entry.get('read')} tokens read, ${entry.get('written')} written`,
    ...sent.map(content => `--- sent\n${content}`),
    `--- thinking\n${reply.get('thinking') ?? ''}`,
    `--- reply\n${reply.get('text') ?? reply.get('reason')}`,
    ...calls.map(call => `--- call\n${call}`),
  ].join('\n')
}

export const logBatch = ({ out }: Run, batch: Batch): string => logs(`${out}log/`, nameOf(batch))
  .flatMap(({ step, lines }) => lines.map(line => turnText(step, parseJson(line)))).join('\n\n')

const savedTooltips = (run: Run, batch: Batch) => filesFrom(saved(run, 'tooltips', batch), batch.map(({ id }) => id), tooltipFrom)

// Tooltips straight from the code in run.code, in one conversation.
export const writeBatch = async (run: Run, batch: Batch): Promise<Finished> => {
  const { lib, mod, code, context } = run, keys = keysOf(lib, mod)
  const english = { ...lib, docs: lib.docs.filter(doc => doc.path.endsWith('/en_us.json')) }
  const messages = askForTooltips(lib, mod, batch, code, batch.map(({ id }) => search(english, id)).join('\n'), keys)
  const known = savedTooltips(run, batch)
  const made = await step(run, 'tooltips', batch, known, () => work(run, { batch, step: 'tooltips' }, startAgent(lib, tooltipTask(lib, batch, keys), new Map(), messages, context)))
  return made.kind === 'failed' ? made : { kind: 'finished', note: known ? 'already done' : `\n${tooltipDigest(made.value)}` }
}
