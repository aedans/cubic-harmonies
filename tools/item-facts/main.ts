// Has a local model read a mod's source, list what its items do, and write their tooltips. Decompile the mod first:
//   java -jar vineflower.jar mods/ProjectE.jar /tmp/projecte
// Then, with a model server running (`systemctl --user start avalon` on orange):
//   node tools/item-facts/main.ts run --mod projecte --source /tmp/projecte --items void_ring,zero_ring
// Similar items are done together. For each batch, the model writes files of facts from the code, then tooltips from
// those, rereading and rewriting as it goes. With --verify, a new conversation then checks every line against the code.
// What it still doubts after three rounds of fixes is dropped.
// Commands:
//   list    the batches, and the classes each item starts from, without asking the model
//   run     the tooltips
//   size    how much code --whole starts from, and which files it leaves out
//   write   the tooltips in one step, from code split into parts of --chars that fit a prompt; --first ID,... goes first
//   parts   which batches and files are in each part
//   log     every turn of the conversations about a batch: what was sent, the thinking and the reply
//   digest  the tooltips so far, with what the model was unsure of
// Options:
//   --pack DIR    the pack's own code or configs, which change the mod; can be repeated
//   --items       only these; every item otherwise
//   --chosen      only those listed in tools/item-facts/items/<mod>.txt: one for each family worth explaining
//   --verify      have a second conversation check every line, and send back what it doubts
//   --whole       start each batch from all of the mod's code; needs a mod that fits, and a --context to match
//   --parallel N  how many batches to work on at once; the server needs as many slots
//   --out DIR     where results go, tools/item-facts/out/ otherwise
//   --context N   how many tokens the server's context holds, 98304 otherwise; it decides when the model has to finish
//   --server URL  http://orange:8080 otherwise
// Results go in <out>/<mod>/facts, drafts and checked, one file per batch, named after its first item, with every turn in
// log. Delete one to
// redo it, along with those of the steps after it.
import { readFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { batches } from './batch.ts'
import type { Batch } from './batch.ts'
import { catalog } from './catalog.ts'
import { readDocs } from './files.ts'
import { library } from './library.ts'
import { parts } from './parts.ts'
import { digestBatch, logBatch, runBatch, writeBatch } from './run.ts'
import type { Run } from './run.ts'
import { promptFor, whole } from './whole.ts'

const chosenItems = (mod: string): string[] =>
  readFileSync(new URL(`items/${mod}.txt`, import.meta.url), 'utf8').split('\n').filter(id => id !== '')

const { values, positionals: [command = ''] } = parseArgs({
  allowPositionals: true,
  options: {
    mod: { type: 'string' },
    source: { type: 'string' },
    pack: { type: 'string', multiple: true, default: [] },
    items: { type: 'string' },
    chosen: { type: 'boolean', default: false },
    context: { type: 'string', default: '98304' },
    verify: { type: 'boolean', default: false },
    whole: { type: 'boolean', default: false },
    chars: { type: 'string', default: '540000' },
    first: { type: 'string', default: '' },
    only: { type: 'boolean', default: false },
    parallel: { type: 'string', default: '1' },
    out: { type: 'string', default: fileURLToPath(new URL('out', import.meta.url)) },
    server: { type: 'string', default: 'http://orange:8080' },
  },
})
const { mod, source } = values
if (!mod || !source) throw new Error('--mod and --source are needed')

const lib = library(readDocs(source), values.pack.flatMap(dir => readDocs(dir, `pack/${basename(resolve(dir))}/`)))
const all = catalog(lib, mod)
const wanted = values.items?.split(',') ?? (values.chosen ? chosenItems(mod) : undefined)
const unknown = wanted?.filter(id => !all.some(item => item.id === id)) ?? []
if (unknown.length) throw new Error(`${mod} has no ${unknown.join(', ')}`)
const queue = batches(wanted ? all.filter(item => wanted.includes(item.id)) : all)
const run: Run = { server: { url: values.server }, context: Number(values.context), lib, mod, out: `${join(values.out, mod)}/`, verify: values.verify, code: values.whole ? whole(lib).text : '' }

const work = async (): Promise<void> => {
  const batch = queue.shift()
  if (!batch) return
  const started = Date.now()
  const result = await runBatch(run, batch)
  const note = result.kind === 'finished' ? result.note : result.reason
  console.log(`${batch.map(({ id }) => id).join(', ')} (${Math.round((Date.now() - started) / 1000)} s) ${note}`)
  if (result.kind === 'failed' && result.stop) {
    process.exitCode = 1
    queue.length = 0
  }
  return work()
}

switch (command) {
  case 'size': {
    const { text, paths, left } = whole(lib)
    console.log(`${paths.length} files, ${text.length} characters. Left out:\n${left.join('\n')}`)
    break
  }
  case 'list':
    for (const batch of queue) console.log(batch.map(({ id, name, classes }) => `${id} (${name}): ${classes.join(', ') || '-'}`).join('\n'), '\n')
    break
  case 'digest':
    for (const batch of queue) console.log(`${digestBatch(run, batch)}\n`)
    break
  case 'log':
    for (const batch of queue) console.log(logBatch(run, batch))
    break
  // One step from code to tooltips, part by part. The parts that have the first items go first, and with --only no
  // others are done.
  case 'write': case 'parts': {
    const first = values.first.split(',').filter(id => id !== ''), isFirst = (batch: Batch) => batch.some(({ id }) => first.includes(id))
    const split = parts(lib, batches(all.filter(({ id }) => chosenItems(mod).includes(id))), Number(values.chars))
    const inOrder = split.map(part => ({ ...part, batches: part.batches.filter(batch => !values.only || isFirst(batch)).sort((a, b) => Number(isFirst(b)) - Number(isFirst(a))) }))
      .filter(part => part.batches.length).sort((a, b) => Number(b.batches.some(isFirst)) - Number(a.batches.some(isFirst)))
    for (const part of inOrder) {
      console.log(`part: ${part.batches.length} batches, ${part.docs.length} files, ${part.chars} characters: ${part.batches.map(batch => batch[0]?.id).join(' ')}`)
      if (command === 'parts') { console.log(part.docs.map(({ path }) => `    ${path}`).join('\n')); continue }
      const code = promptFor(part.docs)
      for (const batch of part.batches) {
        const started = Date.now(), result = await writeBatch({ ...run, code }, batch)
        console.log(`${batch.map(({ id }) => id).join(', ')} (${Math.round((Date.now() - started) / 1000)} s) ${result.kind === 'finished' ? result.note : result.reason}`)
        if (result.kind === 'failed' && result.stop) process.exit(1)
      }
    }
    break
  }
  case 'run':
    await Promise.all(Array.from({ length: Number(values.parallel) }, work))
    break
  default:
    throw new Error('the command is list, size, parts, write, run, log or digest')
}
