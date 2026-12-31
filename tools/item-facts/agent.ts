// A conversation in which the model reads code and works on a set of notes with tools, until it stops calling them. It
// hears at once what's wrong with a note, and rereads them all before it's done. How full its context is decides when
// it has to stop reading and finish, so it never runs out.
import { MAX_REPLY_TOKENS } from '../local-model/index.ts'
import type { ChatReply, Message, ToolCall } from '../local-model/index.ts'
import type { Library } from './library.ts'
import { parseJson } from './reply.ts'
import { isWriting, useTool } from './tools.ts'
import type { Texts } from './tools.ts'

export type Files<T> = Map<string, T>
export type Task<T> = {
  // The notes it has to write, each notes/<name>.json.
  names: string[]
  // Whether it can look at code, or already has all it gets.
  reads?: boolean
  // What a note looks like, for when one can't be read.
  shape: string
  parse: (value: unknown) => T | undefined
  // What's wrong with the notes so far, for the model to fix.
  problems: (files: Files<T>) => string[]
  // What to look for when rereading.
  review: string
}
// Context is the server's, in tokens, used how much of it is full, and base how much was after the first turn. Seen is every call it has made and note it has
// written, and stale how many turns in a row brought nothing new.
export type Agent<T> = {
  lib: Library; task: Task<T>; files: Texts; messages: Message[]
  context: number; base: number; used: number; warned: boolean; reviewed: boolean; seen: string[]; stale: number
}
export type AgentNext<T> =
  | { kind: 'ask'; agent: Agent<T> }
  | { kind: 'done'; files: Files<T> }
  | { kind: 'failed'; reason: string; unreachable: boolean }
type Answered<T> = { agent: Agent<T>; answers: Message[]; news: boolean }

const MOST_STALE = 3
const MAX_RESULT_CHARS = 40_000
const CHARS_PER_TOKEN = 3
// Of the context left after the first turn: when it's told to wrap up, and when it can't read any more. The first pass stops
// early, to leave room to look things up while rereading.
const LIMITS = { first: { wrapUp: 0.5, noReading: 0.62 }, reread: { wrapUp: 0.8, noReading: 0.9 } }

export const WORKING = `You work with tools: Read, Grep and Glob to look at the code, and Write and Edit for your notes, which are JSON files under notes/. Call several tools at once when they don't depend on each other. Write a note as soon as you know enough for it, then keep reading and Edit it as you learn more: it doesn't have to be right the first time. When every note is written and right, reply without calling a tool.`

export const startAgent = <T>(lib: Library, task: Task<T>, files: Files<T>, messages: Message[], context: number): Agent<T> => ({
  lib, task, messages, context,
  files: new Map([...files].map(([name, content]) => [name, JSON.stringify(content, null, 1)])),
  base: 0, used: 0, warned: false, reviewed: false, seen: [], stale: 0,
})

const list = (lines: string[]) => lines.map(line => `- ${line}`).join('\n')
const usable = <T>({ context }: Agent<T>) => context - MAX_REPLY_TOKENS
const isPast = <T>(agent: Agent<T>, limit: 'wrapUp' | 'noReading') =>
  agent.used > agent.base + (usable(agent) - agent.base) * LIMITS[agent.reviewed ? 'reread' : 'first'][limit]

const parsed = <T>({ task, files }: Agent<T>): Files<T> => new Map([...files].flatMap(([name, text]): [string, T][] => {
  const content = task.parse(parseJson(text))
  return content === undefined ? [] : [[name, content]]
}))

const problems = <T>(agent: Agent<T>): string[] => {
  const files = parsed(agent)
  return [
    ...[...agent.files.keys()].filter(name => !files.has(name)).map(name => `notes/${name}.json can't be read. It has to be JSON like ${agent.task.shape}`),
    ...agent.task.problems(files),
  ]
}

const missing = <T>({ task, files }: Agent<T>): string[] => task.names.filter(name => !files.has(name)).map(name => `notes/${name}.json`)

// Notes that are all there are worth having, even if it couldn't finish.
const stop = <T>(agent: Agent<T>, reason: string): AgentNext<T> => {
  const files = parsed(agent)
  return agent.task.names.every(name => files.has(name)) ? { kind: 'done', files } : { kind: 'failed', reason, unreachable: false }
}

const ask = <T>(agent: Agent<T>): AgentNext<T> => {
  if (agent.stale >= MOST_STALE) return stop(agent, 'it was going in circles')
  return agent.used > usable(agent) ? stop(agent, 'its context is full') : { kind: 'ask', agent }
}

const user = <T>(agent: Agent<T>, content: string): Agent<T> => ({ ...agent, messages: [...agent.messages, { role: 'user', content }] })

const cut = (text: string, room: number) => text.length > room ? `${text.slice(0, room)}\n[cut: read or search for less at once]` : text

const answer = <T>({ agent, answers, news }: Answered<T>, call: ToolCall, room: number): Answered<T> => {
  const say = (content: string, next = agent, isNews = false): Answered<T> =>
    ({ agent: next, answers: [...answers, { role: 'tool', id: call.id, content }], news: news || isNews })
  if (!isWriting(call) && agent.task.reads === false) return say('There is only Write and Edit. If the code you were given leaves something open, list it under "unsure".')
  if (!isWriting(call) && isPast(agent, 'noReading')) return say(`There is no room left to read more${agent.reviewed ? '' : ' for now'}. Write or fix your notes with what you know, then finish.`)
  const used = useTool(agent.lib, agent.task.names, agent.files, call)
  switch (used.kind) {
    case 'refused': return say(used.reason)
    case 'shown': return agent.seen.includes(used.key)
      ? say('You already have this, further up.')
      : say(cut(used.text, room), { ...agent, seen: [...agent.seen, used.key] }, true)
    case 'written': {
      const key = `Write ${used.name} ${used.files.get(used.name)}`
      // Going back to an earlier version is no progress either.
      if (agent.seen.includes(key)) return say('This note already said exactly that before.')
      const next = { ...agent, files: used.files, seen: [...agent.seen, key] }
      const wrong = problems(next), left = missing(next)
      return say([
        `Saved notes/${used.name}.json.`,
        wrong.length ? `To fix:\n${list(wrong)}` : '',
        left.length ? `Still to write: ${left.join(', ')}` : '',
      ].filter(line => line !== '').join('\n'), next, true)
    }
  }
}

// Said along with the last result, once.
const warn = <T>(agent: Agent<T>): Agent<T> => {
  const last = agent.messages.at(-1)
  if (agent.warned || !isPast(agent, 'wrapUp') || last?.role !== 'tool') return agent
  const left = missing(agent)
  const content = `${last.content}\n\n<system-reminder>You have used most of your context. Look up only what you still need to settle, ${left.length ? `write ${left.join(', ')}` : 'fix your notes'}, then finish.</system-reminder>`
  return { ...agent, warned: true, messages: [...agent.messages.slice(0, -1), { ...last, content }] }
}

const onCalls = <T>(agent: Agent<T>, calls: ToolCall[]): AgentNext<T> => {
  const left = Math.max(usable(agent) - agent.used, 0) * CHARS_PER_TOKEN
  const room = Math.min(MAX_RESULT_CHARS, Math.floor(left / calls.length / 2))
  const done = calls.reduce<Answered<T>>((so, call) => answer(so, call, room), { agent, answers: [], news: false })
  return ask(warn({ ...done.agent, messages: [...done.agent.messages, ...done.answers], stale: done.news ? 0 : agent.stale + 1 }))
}

// It stopped calling tools.
const onEnd = <T>(agent: Agent<T>): AgentNext<T> => {
  const left = missing(agent), wrong = problems(agent)
  if (left.length) return ask(user({ ...agent, stale: agent.stale + 1 }, `You're not done. Still to write: ${left.join(', ')}`))
  // Problems it leaves after being told twice are for the caller to drop.
  if (agent.reviewed) return stop(agent, `a note is still wrong: ${wrong.join('; ')}`)
  return ask(user({ ...agent, reviewed: true, warned: false, stale: 0 }, [
    `Before you finish, reread your notes as if someone else wrote them. ${agent.task.review}`,
    `Edit what needs it${agent.task.reads === false ? '' : ', reading more code first where you have to'}. If nothing does, just say so.`,
    wrong.length ? `To fix:\n${list(wrong)}` : '',
  ].filter(line => line !== '').join('\n\n')))
}

export const advance = <T>(agent: Agent<T>, reply: ChatReply): AgentNext<T> => {
  switch (reply.kind) {
    case 'unreachable': return { kind: 'failed', reason: reply.reason, unreachable: true }
    // The reply is lost, so ask again.
    case 'unfinished': return agent.stale + 1 >= MOST_STALE ? stop(agent, reply.reason) : { kind: 'ask', agent: { ...agent, stale: agent.stale + 1 } }
    case 'message': {
      const { text, thinking, calls, used } = reply
      const next: Agent<T> = { ...agent, used, base: agent.base || used, messages: [...agent.messages, { role: 'assistant', content: text, thinking, calls }] }
      return calls.length ? onCalls(next, calls) : onEnd(next)
    }
  }
}
