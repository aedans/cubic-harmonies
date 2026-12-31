// What the model finds out about a batch: a file for each item, and one for what several share.
import type { Message } from '../local-model/index.ts'
import type { Batch } from './batch.ts'
import { WORKING } from './agent.ts'
import type { Files, Task } from './agent.ts'
import { checkFacts } from './evidence.ts'
import type { Library } from './library.ts'
import { opening } from './look.ts'
import { all, fields, texts } from './reply.ts'

export type FactKind = (typeof FACT_KINDS)[number]
// Items are the IDs of those it's true of. The quote is the code that shows it.
export type Fact = { kind: FactKind; items: string[]; text: string; file: string; quote: string }
export type FactFile = { purpose: string; facts: Fact[]; unsure: string[] }

const FACT_KINDS = ['effect', 'control', 'number', 'requirement', 'placed', 'cost'] as const
const SHARED = 'shared'

const SHAPE = '{"purpose":"...","facts":[{"kind":"effect","items":["..."],"text":"...","file":"...","quote":"..."}],"unsure":["..."]}'

const RULES = `You read a Minecraft mod's decompiled source and report what a few similar items do, for a player who has never used the mod.

${WORKING}

There is a note for each item, named after its ID, and one named "${SHARED}" for what several of them have in common. Each is ${SHAPE}:
- purpose: one short, plain sentence on what the item is for. Empty in "${SHARED}".
- facts: what a player needs to know. Each has a kind, the IDs of the items it's true of, a short text, the file it comes from, and a quote.
  Kinds are:
  - effect: what it does, and when (held, in the inventory, worn, right-clicked).
  - control: a key or click and what it does.
  - number: a range, amount, speed or capacity, with its unit.
  - requirement: something it needs in order to work, such as fuel, power or being switched on. Not how much of it.
  - cost: everything about how much FE or EMC it takes, what that depends on and how it's paid. Keep it out of the other kinds.
  - placed: what it does inside another block, such as a pedestal or chest.
- unsure: anything important you couldn't settle.

Rules:
- Put what several items share in "${SHARED}" once, and check that it really is true of each: they can differ in range, charges, speed or keys. What sets an item apart goes in its own file.
- Use only the source you've been shown, never what you remember about the mod. Versions differ.
- A quote is copied exactly from the file, without its line numbers, without "..." and without changes. One statement or line is enough.
- When a class inherits from or calls something that decides what the item does, read it before writing it down.
- A number set by a config comes from where the config defines its default, or from a config file if one is shown. Look it up. Say so when something is off by default.
- Files under pack/ are the modpack's own code. Its mixins change the mod's classes. Report what happens with them applied, quote the pack's file for what they change, and never report the mod's behavior they replace.
- Files under vanilla/ are Minecraft's own code. A mod's class does everything the vanilla class it extends does, unless it overrides it: a block that extends TntBlock is lit by redstone. Report that too.
- Check a condition's direction before writing it down: what happens when it's true, and what when it's false.
- Explain how to get it going and keep it going, not just what comes out: what it needs around it, what fills or feeds it, how long that takes, and what stops it. When a mob or another block does part of the work, read that class too. A bee nest, for one, is explained mostly by what bees do.
- When one condition limits another, such as a range inside a bigger area, report what holds with both.
- 20 ticks are one second, and code that runs every tick runs 20 times a second. 2 health is one heart, and 2 food is one shank. Put numbers into a formula instead of guessing what it gives.
- A key's control comes from the code that handles the key, and which interface it asks the item for. Don't guess the key from what a method does. When a key is registered with a modifier such as Shift, the game already shows it as part of the key's name, so say that.
- Leave out how the code works, crafting recipes, and anything true of every item.`

const REVIEW = `Expect to have missed code that matters, and look for it now. Take your time.

First, what isn't in front of you:
- For every method, field or config that decides a fact but whose own code you haven't read, Read or Grep it. A method's name doesn't show what it does.
- For every number, Grep its constant, method and config names under pack/. The modpack often replaces a number from somewhere else than a mixin into the class you read, and then the mod's own number is wrong.
- For every key and click, find the code that handles it.
- For everything an item needs or takes in, find what else could give it that.

- For everything in "unsure" that a player would care about, look it up, in vanilla/ too, and take it off the list once it's settled. A fact that rests on something still unsure says so, or goes.
- For every place that checks for an item from outside its class, say what the player gets from it, or be sure it's nothing.

Then check each fact against the code it quotes:
- Is every number worked out step by step, with the right unit? A value's name or the mod's own text can call a rate per tick when the code divides it up.
- Does the key or click come from the code that handles it?
- Is it held, in the hotbar, worn or anywhere in the inventory, and is each condition the right way round?
- Did you read the pack's changes to every class the items work through?
- Is a shared fact true of every item it lists?
- Is it true every time, or only for some contents, modes or settings? Say which.
- Does it make a difference in play? A hit right after a stronger one does no damage, and a config can turn an ability off.
- Would a player know how to get each item working?`

const isKind = (value: unknown): FactKind | undefined => FACT_KINDS.find(name => name === value)

const factFrom = (value: unknown): Fact | undefined => {
  const found = fields(value)
  const kind = isKind(found.get('kind')), items = texts(found.get('items'))
  const text = found.get('text'), file = found.get('file'), quote = found.get('quote')
  return kind && items && typeof text === 'string' && typeof file === 'string' && typeof quote === 'string'
    ? { kind, items, text, file, quote }
    : undefined
}

export const factFileFrom = (value: unknown): FactFile | undefined => {
  const found = fields(value)
  const purpose = found.get('purpose'), facts = all(found.get('facts'), factFrom), unsure = texts(found.get('unsure'))
  return typeof purpose === 'string' && facts && unsure ? { purpose, facts, unsure } : undefined
}

export const allFacts = (files: Files<FactFile>): Fact[] => [...files.values()].flatMap(({ facts }) => facts)

export const factsTask = (lib: Library, batch: Batch): Task<FactFile> => {
  const ids = batch.map(({ id }) => id)
  return {
    names: batch.length > 1 ? [SHARED, ...ids] : ids,
    shape: SHAPE,
    parse: factFileFrom,
    review: REVIEW,
    problems: files => [
      ...[...files].flatMap(([name, { facts }]) => checkFacts(lib, facts).rejected
        .map(({ fact, reason }) => `${name}: "${fact.text}": ${reason}. Copy the quote exactly, or drop the fact.`)),
      ...[...files].filter(([name, { purpose }]) => name !== SHARED && purpose === '').map(([name]) => `${name} needs a purpose`),
      ...[...files].flatMap(([name, { facts }]) => facts.flatMap(({ items }) => items.filter(id => !ids.includes(id)).map(id => `${name}: ${id} isn't one of the items`))),
      ...ids.filter(id => files.has(id) && !allFacts(files).some(({ items }) => items.includes(id))).map(id => `nothing lists ${id} in its items yet`),
    ],
  }
}

// Code is all of the mod's, or empty to start from the items' own classes.
export const askForFacts = (lib: Library, mod: string, batch: Batch, code: string): Message[] => [
  { role: 'system', content: code === '' ? RULES : `${code}\n\n${RULES}` },
  { role: 'user', content: opening(lib, mod, batch, code !== '') },
]
