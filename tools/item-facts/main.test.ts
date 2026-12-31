// Runs the real command against a pretend model server.
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const MOD = 'item_facts_test'
const main = fileURLToPath(new URL('main.ts', import.meta.url))

test('a run writes facts and drafts once, and with --verify checks them, dropping a line that stays wrong', async context => {
  const folder = mkdtempSync(join(tmpdir(), 'item-facts-'))
  const source = join(folder, 'source'), out = join(folder, 'out')
  mkdirSync(join(source, `assets/${MOD}/lang`), { recursive: true })
  writeFileSync(join(source, `assets/${MOD}/lang/en_us.json`), JSON.stringify({ [`item.${MOD}.ring`]: 'Ring' }))
  writeFileSync(join(source, 'Ring.java'), 'class Ring { void pull() { magnet(5); } }')
  let requests = 0
  const write = (name: string, content: unknown) => ({
    message: {
      content: '', reasoning_content: 'hmm',
      tool_calls: [{ id: 'a', type: 'function', function: { name: 'Write', arguments: JSON.stringify({ file_path: `notes/${name}.json`, content: JSON.stringify(content) }) } }],
    },
    finish_reason: 'tool_calls',
  })
  const done = { message: { content: 'Done', reasoning_content: 'hmm' }, finish_reason: 'stop' }
  const facts = write('ring', {
    purpose: 'Pulls items', unsure: [],
    facts: [{ kind: 'number', items: ['ring'], text: '5 blocks', file: 'Ring.java', quote: 'magnet(5);' }],
  })
  const draft = (range: string) => write('ring', { purpose: 'Pulls items to you', numbers: [range], use: [], changes: [] })
  const right = { line: 1, working: 'magnet(5)', verdict: 'right', fix: '' }
  const wrong = { line: 1, working: 'magnet(5)', verdict: 'wrong', fix: '5 blocks' }
  // Facts and a draft, each reread before it's done. Then a check, and three rounds of a fix and a check of only the
  // line that changed.
  const replies = [
    facts, done, done, draft('6 blocks'), done, done,
    write('verdicts', [right, { ...wrong, line: 2 }]), done, done,
    ...['7', '8', '9'].flatMap(range => [draft(`${range} blocks`), done, done, write('verdicts', [wrong]), done, done]),
  ]
  const server = createServer((request, response) => {
    requests++
    request.resume()
    response.setHeader('Content-Type', 'application/json')
    const reply = replies[requests - 1]
    response.end(JSON.stringify({ choices: [reply], usage: { prompt_tokens: 100, completion_tokens: 10 } }))
  })
  await new Promise<void>(listening => server.listen(0, '127.0.0.1', listening))
  context.after(() => {
    server.close()
    rmSync(folder, { recursive: true })
  })
  const address = server.address()
  assert.ok(address !== null && typeof address === 'object')
  const args = [main, 'run', '--mod', MOD, '--source', source, '--out', out, '--server', `http://127.0.0.1:${address.port}`]

  const command = async (...extra: string[]) => (await promisify(execFile)(process.execPath, [...args, ...extra])).stdout

  await command()
  await command()
  assert.equal(requests, 6)
  assert.ok(existsSync(join(out, MOD, 'drafts/ring.json')))
  const { stdout: logged } = await promisify(execFile)(process.execPath, [main, 'log', ...args.slice(2)])
  assert.equal(logged.match(/thinking\nhmm/g)?.length, 6)
  await command('--verify')
  await command('--verify')
  assert.equal(requests, replies.length)
  const { stdout } = await promisify(execFile)(process.execPath, [main, 'digest', ...args.slice(2)])
  assert.equal(stdout, 'ring: Pulls items to you\n  x wrong, dropped from ring: 9 blocks (magnet(5))\n\n')
})
