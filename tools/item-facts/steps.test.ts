// Run with: node --test tools/item-facts/
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MAX_REPLY_TOKENS } from '../local-model/index.ts'
import type { ChatReply } from '../local-model/index.ts'
import { advance, startAgent } from './agent.ts'
import type { Agent, AgentNext } from './agent.ts'
import { batches } from './batch.ts'
import { catalog } from './catalog.ts'
import { askForVerdicts, claimsOf, doubts, verdictsOn, verdictsTask, withoutDoubts } from './check.ts'
import { askForDrafts, draftsTask } from './draft.ts'
import type { Draft } from './draft.ts'
import { checkFacts, forTooltip } from './evidence.ts'
import { askForFacts, factsTask } from './facts.ts'
import type { FactFile } from './facts.ts'
import { library, search } from './library.ts'
import { opening } from './look.ts'
import { askForTooltips, tooltipTask } from './tooltip.ts'
import { missingCode, settingsFor } from './missing.ts'
import { textsAbout, wrongNames } from './names.ts'
import { useTool } from './tools.ts'

const lib = library([
  { path: 'a/Ring.java', text: 'import b.Base;\nclass Ring extends Base {\n   int range = Config.RANGE;\n}\n' },
  { path: 'a/Base.java', text: 'class Base {\n   void pull(  ) { magnet(5); }\n}\n' },
  { path: 'a/Items.java', text: 'class Items {\n   Object RING = register("ring", Ring::new);\n   Object ROCK = register("rock", Item::new);\n}\n' },
  { path: 'data/m/loot_table/blocks/ring.json', text: '{"drops":"nothing"}' },
  { path: 'assets/m/lang/en_us.json', text: '{"item.m.ring":"Ring","item.m.ring.tip":"no","block.m.rock":"Rock","item.other.x":"X"}' },
], [
  { path: 'pack/BaseMixin.java', text: '@Mixin(value = Base.class, remap = false)\nclass BaseMixin {\n   int strength() { return 9; }\n}\n' },
  { path: 'pack/data/m/loot_table/blocks/ring.json', text: '{"drops":"honeycomb"}' },
])
const items = catalog(lib, 'm')
const ring = items.filter(item => item.id === 'ring')
const CONTEXT = 98_304
const start = (batch = ring, context = CONTEXT): Agent<FactFile> => startAgent(lib, factsTask(lib, batch), new Map(), askForFacts(lib, 'm', batch, ''), context)
const calling = (name: string, input: unknown, used = 1000): ChatReply =>
  ({ kind: 'message', text: '', thinking: '', calls: [{ id: 'c', name, input: JSON.stringify(input) }], used })
const finish: ChatReply = { kind: 'message', text: 'Done', thinking: '', calls: [], used: 1000 }
const fact = (quote: string, file = 'Base.java', kind: 'effect' = 'effect') => ({ kind, items: ['ring'], text: 'pulls', file, quote })
const note = (quote: string) => JSON.stringify({ purpose: 'Pulls', facts: [fact(quote)], unsure: [] })
const write = (quote: string) => calling('Write', { file_path: 'notes/ring.json', content: note(quote) })
const read = calling('Read', { file_path: 'Base.java' })
const after = <T>(from: Agent<T>, ...replies: ChatReply[]): AgentNext<T> =>
  replies.reduce<AgentNext<T>>((next, reply) => next.kind === 'ask' ? advance(next.agent, reply) : next, { kind: 'ask', agent: from })
const told = <T>(next: AgentNext<T>): string => next.kind === 'ask' ? next.agent.messages.at(-1)?.content ?? '' : ''
const use = (name: string, input: unknown): string => {
  const used = useTool(lib, ['ring'], new Map(), { id: 'c', name, input: JSON.stringify(input) })
  return used.kind === 'shown' ? used.text : used.kind === 'refused' ? used.reason : 'written'
}

test('the catalog finds items and the classes that make them', () => {
  assert.deepEqual(items.map(({ id, classes }) => [id, classes]), [['ring', ['Ring']], ['rock', ['a/Items.java']]])
})

test('a search skips imports and says when nothing matches', () => {
  assert.match(search(lib, 'base'), /Ring\.java:2/)
  assert.doesNotMatch(search(lib, 'base'), /import/)
  assert.match(search(lib, 'nothing here'), /no matches/)
})

test("a batch starts with its classes, their parents, the pack's changes, and the pack's loot table", () => {
  const shown = opening(lib, 'm', ring)
  assert.match(shown, /class Ring[\s\S]*honeycomb[\s\S]*magnet\(5\)[\s\S]*return 9/)
  assert.doesNotMatch(shown, /nothing/)
})

test('a batch starts with the code elsewhere that checks for its items', () => {
  const doc = (path: string, text: string) => ({ path, text })
  const mod = library([
    doc('a/Ring.java', 'class Ring {}'),
    doc('a/Items.java', 'class Items {\n   Object RING = register("ring", new Ring());\n}'),
    doc('a/Abilities.java', 'class Abilities {\n   boolean fly() { return has(Items.RING); }\n}'),
    doc('a/datagen/Recipes.java', 'class Recipes {\n   void craft() { shaped(Items.RING); }\n}'),
    doc('assets/m/lang/en_us.json', '{"item.m.ring":"Ring"}'),
  ], [])
  const shown = opening(mod, 'm', catalog(mod, 'm'))
  assert.match(shown, /checks for ring[\s\S]*a\/Abilities\.java[\s\S]*boolean fly/)
  assert.doesNotMatch(shown, /void craft/)
})

test("a batch starts with the Minecraft classes its own extend, but not the ones everything does", () => {
  const doc = (path: string, text: string) => ({ path, text })
  const mod = library([
    doc('a/Nova.java', 'class Nova extends TntBlock {}'),
    doc('a/Items.java', 'class Items {\n   Object NOVA = register("nova", new Nova());\n   Object ROCK = register("rock", new Rock());\n}'),
    doc('a/Rock.java', 'class Rock extends Block {}'),
    doc('assets/m/lang/en_us.json', '{"block.m.nova":"Nova","block.m.rock":"Rock"}'),
  ], [], [doc('vanilla/TntBlock.java', 'class TntBlock extends Block { boolean lit() { return hasNeighborSignal(); } }'), doc('vanilla/Block.java', 'class Block { void everything() {} }')])
  const shown = opening(mod, 'm', catalog(mod, 'm'))
  assert.match(shown, /hasNeighborSignal/)
  assert.doesNotMatch(shown, /void everything/)
})

test("what's still unsure is shown to whoever writes the tooltip", () => {
  const facts = new Map([['ring', { purpose: 'Pulls', facts: [], unsure: ['Whether it pulls mobs'] }]])
  assert.match(askForDrafts({ batch: ring, facts, verified: [], ownText: '', keys: [] })[1]?.content ?? '', /<unsure>[\s\S]*Whether it pulls mobs/)
})

test('Read, Grep and Glob show the code like Claude Code does', () => {
  assert.match(use('Read', { file_path: 'Base' }), /=== a\/Base\.java\n1\tclass Base[\s\S]*changes this class with pack\/BaseMixin[\s\S]*return 9/)
  assert.match(use('Read', { file_path: 'a/Nope.java' }), /no file a\/Nope\.java/)
  assert.equal(use('Grep', { pattern: 'magnet\\(\\d', '-C': 0 }), 'a/Base.java\n2:   void pull(  ) { magnet(5); }')
  assert.match(use('Grep', { pattern: 'magnet' }), /1-class Base/)
  assert.equal(use('Grep', { pattern: 'magnet', output_mode: 'files_with_matches' }), 'a/Base.java')
  assert.match(use('Grep', { pattern: 'magnet(' }), /isn't a regular expression/)
  assert.equal(use('Glob', { pattern: '**/*{Ring,Base}.java' }), 'a/Ring.java\na/Base.java')
  assert.match(use('Write', { file_path: 'a/Base.java', content: '' }), /Only these/)
})

test("facts from the pack's code are marked, and copied line numbers don't matter", () => {
  const checked = checkFacts(lib, [fact('int strength() { return 9; }', 'pack/BaseMixin.java'), fact('2\tvoid pull() {\n3\t magnet(5); }')])
  assert.deepEqual(checked.verified.map(({ from }) => from), ['pack', 'mod'])
  const cost = checkFacts(lib, [{ ...fact('magnet(5);'), kind: 'cost' }])
  assert.deepEqual([cost.verified.length, forTooltip(cost.verified).length], [1, 0])
})

test('a note can be edited, is reread before the end, and keeps its last version', () => {
  assert.match(told(after(start(), write('magnet(50000);'))), /isn't in Base\.java/)
  const edit = calling('Edit', { file_path: 'notes/ring.json', old_string: '50000', new_string: '5' })
  const reread = after(start(), write('magnet(50000);'), edit, finish)
  assert.match(told(reread), /reread your notes/)
  const end = after(start(), write('magnet(50000);'), edit, finish, read, finish)
  assert.equal(end.kind === 'done' && end.files.get('ring')?.facts[0]?.quote, 'magnet(5);')
  assert.match(told(after(start(), calling('Write', { file_path: 'notes/ring.json', content: '{' }))), /can't be read/)
})

test('every item needs its note', () => {
  assert.match(told(after(start(items), write('magnet(5);'), finish)), /Still to write: notes\/shared\.json, notes\/rock\.json/)
})

test('a filling context first gets a warning, then only writing, then an end, always short of the limit', () => {
  const filled = (share: number) => Math.floor((CONTEXT - MAX_REPLY_TOKENS) * share)
  const readAt = (share: number) => calling('Read', { file_path: 'Base.java' }, filled(share))
  // The limits count from what the first turn already filled.
  const opened = calling('Grep', { pattern: 'nothing' }, 1)
  assert.doesNotMatch(told(after(start(), opened, readAt(0.4))), /system-reminder/)
  assert.match(told(after(start(), opened, readAt(0.55))), /magnet[\s\S]*system-reminder/)
  assert.match(told(after(start(), opened, readAt(0.7))), /no room left to read/)
  // Rereading has room of its own.
  assert.match(told(after(start(), opened, write('magnet(5);'), finish, readAt(0.7))), /magnet/)
  assert.match(told(after(start(), opened, write('magnet(5);'), finish, readAt(0.95))), /no room left to read/)
  assert.equal(after(start(), opened, write('magnet(5);'), readAt(1.01)).kind, 'done')
  assert.equal(after(start(), opened, readAt(1.01)).kind, 'failed')
})

test('a line too long, an invented key or a key by its letter is pointed out', () => {
  const task = draftsTask(ring, ['key.m.pull'])
  const draft = (purpose: string): Map<string, Draft> => new Map([['ring', { purpose, numbers: [], use: [], changes: [] }]])
  assert.equal(task.problems(draft('Pulls items with {key.m.pull}')).length, 0)
  assert.equal(task.problems(draft('Pulls items with {key.m.push}')).length, 1)
  assert.equal(task.problems(draft('Press G to pull')).length, 1)
  assert.equal(task.problems(draft('x'.repeat(200))).length, 1)
  assert.equal(askForDrafts({ batch: ring, facts: new Map(), verified: [], ownText: '', keys: [] }).length, 2)
})

test('going round in circles is noticed, and ends it with what it has', () => {
  assert.match(told(after(start(), read, read)), /already have this/)
  assert.equal(after(start(), read, read, read, read).kind, 'failed')
  assert.equal(after(start(), write('magnet(5);'), read, read, read, read).kind, 'done')
  assert.match(told(after(start(), write('magnet(5);'), write('magnet(50000);'), write('magnet(5);'))), /exactly that before/)
  for (const reply of [finish, calling('Nope', { a: 1 }), { kind: 'unfinished' as const, reason: 'slow' }]) {
    assert.equal(after(start(), reply, reply, reply).kind, 'failed')
  }
})

test('a dead server ends it at once', () => {
  const next = after(start(), { kind: 'unreachable', reason: 'refused' })
  assert.equal(next.kind === 'failed' && next.unreachable, true)
})

test('a check starts from the code without the facts, and a line it never judged is in doubt', () => {
  const claims = [{ line: 'Pulls items', items: ['ring'] }, { line: '6 blocks', items: ['ring'] }]
  const facts = [{ ...fact('magnet(5);'), text: 'secretly pulls' }]
  const shown = askForVerdicts(lib, 'm', ring, facts, claims).map(({ content }) => content).join()
  assert.match(shown, /magnet\(5\)/)
  assert.match(shown, /changes these classes[^:]*:\nBase/)
  assert.doesNotMatch(shown, /secretly/)
  const files = new Map([['verdicts', [{ number: 1, working: 'w', verdict: 'right' as const, fix: '' }]]])
  assert.deepEqual(verdictsTask(claims).problems(files), ['line 2 has no verdict'])
  assert.deepEqual(doubts(verdictsOn(claims, files)).map(({ line }) => line), ['6 blocks'])
})

test('similar items are batched evenly, by class and then by the kind of thing', () => {
  const item = (id: string, name: string) => ({ id, name: id, registrations: [], classes: [name] })
  const signs = Array.from({ length: 7 }, (_, index) => item(`sign_${index}`, 'Sign'))
  const grouped = batches([...signs, item('dm_axe', 'Axe'), item('dm_hoe', 'Hoe'), item('oak_rail', 'Rail'), item('iron_rail', 'Track'), item('bell', 'Bell')])
  assert.deepEqual(grouped.map(batch => batch.length), [4, 3, 2, 2, 1])
  const kinds = batches(Array.from({ length: 6 }, (_, index) => item(`${'abcdef'[index]}_rail`, `Rail${index}`)))
  assert.deepEqual(kinds.map(batch => batch.length), [3, 3])
})

test('a line that items share is checked once, and dropped only from those it was wrong for', () => {
  const draft = (purpose: string): Draft => ({ purpose, numbers: ['5 blocks'], use: [], changes: [] })
  const claims = claimsOf(new Map([['a', draft('x')], ['b', draft('y')]]))
  assert.deepEqual(claims.find(({ line }) => line === '5 blocks')?.items, ['a', 'b'])
  assert.equal(claims.length, 3)
  const doubt = { line: '5 blocks', items: ['a'], working: '', verdict: 'wrong' as const, fix: '' }
  assert.deepEqual(['a', 'b'].map(id => withoutDoubts(id, draft('x'), [doubt]).numbers), [[], ['5 blocks']])
})

test('a tooltip needs proof for every line, and its writer can only write', () => {
  const task = tooltipTask(lib, ring, ['key.m.pull'])
  const begin = startAgent(lib, task, new Map(), askForTooltips(lib, 'm', ring, 'CODE', '', []), CONTEXT)
  const line = (text: string, quote: string) => ({ line: text, proof: [{ file: 'Base.java', quote }] })
  const tooltip = (use: unknown[]) => calling('Write', { file_path: 'notes/ring.json', content: JSON.stringify({ purpose: line('Pulls items', 'magnet(5);'), numbers: [], use, changes: [], unsure: [] }) })
  assert.match(begin.messages[0]?.content ?? '', /^CODE/)
  assert.match(told(after(begin, read)), /only Write and Edit/)
  assert.doesNotMatch(told(after(begin, tooltip([]))), /To fix/)
  assert.match(told(after(begin, tooltip([line('Pushes', 'push(50000);')]))), /quote isn't in/)
  assert.match(told(after(begin, tooltip([{ line: 'Pushes', proof: [] }]))), /has no proof/)
  assert.match(told(after(begin, tooltip([line('Press G to pull', 'magnet(5);')]))), /by its letter/)
  assert.match(told(after(begin, tooltip(Array(9).fill(line('Pulls', 'magnet(5);'))))), /use has over 8/)
  assert.equal(after(begin, tooltip([]), finish, finish).kind, 'done')
})

test('what a draft was missing is found by name, with the text it shows', () => {
  const more = library([
    { path: 'a/Signal.java', text: 'class Signal { Link link; }' },
    { path: 'a/Link.java', text: 'class Link {\n   String help = "signal.help";\n}' },
    { path: 'a/LinkToolItem.java', text: 'class LinkToolItem { void use() { signal.joinUp(other); } }' },
    { path: 'a/ModConfig.java', text: 'class ModConfig {\n   Object a = b.defineInRange("range", 20, 0, 99);\n   Object c = b.define("other", true);\n}' },
    { path: 'assets/m/lang/en_us.json', text: '{"signal.help":"Link two of them"}' },
  ], [])
  const known = more.docs.slice(0, 1), found = missingCode(more, new Map(), ['How Link joins two, and Signal'], known, 1000)
  assert.deepEqual(found.names, ['Link'])
  assert.match(found.text, /Link two of them/)
  assert.deepEqual(missingCode(more, new Map(), ['Who calls joinUp'], known, 1000).names, ['LinkToolItem'])
  assert.deepEqual(missingCode(more, new Map(), ['How the Link Tool works'], known, 1000).names, ['Link', 'LinkToolItem'])
  assert.match(settingsFor(more, [{ path: 'x', text: 'config.range.get()' }]), /"range", 20/)
  assert.doesNotMatch(settingsFor(more, [{ path: 'x', text: 'config.range.get()' }]), /other/)
})

test('shortened item names are caught, and text is found by an ID without its last word', () => {
  const names = ['Signal Block Surveyor', 'Signal Tuner', 'Klein Star Ein']
  assert.deepEqual(wrongNames(names, 'Use a Signal Surveyor, then a Signal Tuner'), ['"Signal Surveyor" is called Signal Block Surveyor'])
  assert.deepEqual(wrongNames(names, 'Drains a Klein Star or Flint And Steel'), [])
  const book = library([{ path: 'assets/m/lang/en_us.json', text: '{"manual.m.routing_table.page.1":"Dest=Town","item.m.other":"Other"}' }], [])
  assert.equal(textsAbout(book, ['routing_table_book']), 'manual.m.routing_table.page.1: Dest=Town')
})
