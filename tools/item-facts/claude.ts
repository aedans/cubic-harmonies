// Runs Claude Code without a screen, on the plan it's signed in to.
import { execFile, spawn } from 'node:child_process'
import type { ChildProcess } from 'node:child_process'
import { appendFileSync, writeFileSync } from 'node:fs'
import { promisify } from 'node:util'
import { fields, parseJson } from './reply.ts'

export type Usage = { session: number; week: number }
export type Talk = { folder: string; system: string; input: string; log: string }
export type Said = { peak: number; cut: boolean; cost: number; written: number }
export type Claude = { say: (talk: Talk) => Promise<Said>; stop: () => void; running: () => number }

const MODEL = 'claude-haiku-5-5'
const TOOLS = 'Read,Write,Edit'
// Prompts over 100,000 tokens cost five times as much. A little over is cheaper than starting again.
const MOST_TOKENS = 115_000
const MOST_MS = 540_000
const ALONE = ['-p', '--restricted', '--strict-mcp-config']

const run = promisify(execFile)

const numberAt = (value: unknown, name: string): number => {
  const found = fields(value).get(name)
  return typeof found === 'number' ? found : 0
}

const sizeOf = (event: unknown): number => {
  if (fields(event).get('type') !== 'assistant') return 0
  const usage = fields(fields(event).get('message')).get('usage')
  return ['input_tokens', 'cache_read_input_tokens', 'cache_creation_input_tokens', 'output_tokens'].reduce((sum, name) => sum + numberAt(usage, name), 0)
}

const percent = (text: string, name: string): number => Number(text.match(new RegExp(`${name}[^:]*: (\\d+)%`))?.[1] ?? NaN)

// How much of the plan is used. NaN when it can't be read, which is never over a limit.
export const readUsage = async (): Promise<Usage> => {
  try {
    const { stdout } = await run('claude', [...ALONE, '--no-session-persistence', '/usage'], { timeout: 60_000 })
    return { session: percent(stdout, 'Current session'), week: percent(stdout, 'Current week') }
  } catch {
    return { session: NaN, week: NaN }
  }
}

// One question with no tools, for work that needs no files.
export const ask = async (system: string, input: string): Promise<{ text: string; cost: number }> => {
  const asked = run('claude', [...ALONE, '--no-session-persistence', '--model', MODEL, '--effort', 'high', '--tools', '', '--output-format', 'json', '--system-prompt', system],
    { timeout: MOST_MS, maxBuffer: 1e8 })
  asked.child.stdin?.end(input)
  const said = parseJson((await asked).stdout), text = fields(said).get('result')
  if (typeof text !== 'string' || fields(said).get('is_error')) throw new Error(String(text))
  return { text, cost: numberAt(said, 'total_cost_usd') }
}

export const claude = (): Claude => {
  const running = new Set<ChildProcess>()
  let stopped = false
  const say = ({ folder, system, input, log }: Talk) => new Promise<Said>((resolve, reject) => {
    if (stopped) return reject(new Error('stopped'))
    const systemFile = `${log}.system.md`
    writeFileSync(systemFile, system)
    const child = spawn('claude', [
      ...ALONE, '--model', MODEL, '--effort', 'high', '--disable-slash-commands', '--permission-mode', 'acceptEdits',
      '--tools', TOOLS, '--allowedTools', TOOLS, '--output-format', 'stream-json', '--verbose', '--system-prompt-file', systemFile,
    ], { cwd: folder })
    running.add(child)
    const timer = setTimeout(() => child.kill(), MOST_MS)
    let rest = '', errors = '', peak = 0, cut = false, result: unknown
    child.stdout.on('data', data => {
      const lines = `${rest}${data}`.split('\n')
      rest = lines.pop() ?? ''
      for (const line of lines.filter(Boolean)) {
        appendFileSync(log, `${line}\n`)
        const event = parseJson(line)
        peak = Math.max(peak, sizeOf(event))
        if (fields(event).get('type') === 'result') result = event
        if (peak > MOST_TOKENS && !cut) {
          cut = true
          child.kill()
        }
      }
    })
    child.stderr.on('data', data => { errors += data })
    child.on('error', reject)
    child.on('close', code => {
      clearTimeout(timer)
      running.delete(child)
      const ended = fields(result)
      if (ended.get('is_error') || !result && !cut) reject(new Error(`${code} ${String(ended.get('result') ?? errors).slice(0, 300)}`))
      else resolve({ peak, cut, cost: numberAt(result, 'total_cost_usd'), written: numberAt(ended.get('usage'), 'output_tokens') })
    })
    child.stdin.end(input)
  })
  const stop = () => {
    stopped = true
    for (const child of running) child.kill()
  }
  return { say, stop, running: () => running.size }
}
