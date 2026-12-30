// Prices the pack's goals in FE, for factories with and without its optimizations (optimizations.ts). The second Cube should
// get harder whenever new content makes something cheaper, and nothing else should change (docs/PRICING.md, Goals).
//
// Write a dump of the running pack with dump.js first, then run from the pack with:
//   nix develop -c node tools/progression/main.ts <progression.json>            every goal and optimization, as PRICING.md's tables
//   nix develop -c node tools/progression/main.ts <progression.json> <item>...  what's in each item, and its machine time
import { readFileSync } from 'node:fs'
import { FACTORIES, improved, ORDINARY } from './factories.ts'
import type { Factory } from './factories.ts'
import { GOALS } from './goals.ts'
import type { Goal } from './goals.ts'
import { condensed, offersFor } from './offers.ts'
import { OPTIMIZATIONS } from './optimizations.ts'
import { readPack } from './pack.ts'
import type { Pack } from './pack.ts'
import { cheapestPrices, machineHours, total } from './prices.ts'
import type { Part, Prices } from './prices.ts'

type Priced = { name: string; prices: Prices }

const TICKS_PER_HOUR = 72_000

const amount = (fe: number) =>
  !Number.isFinite(fe) ? '' : fe >= 1e8 ? `${Math.round(fe / 1e6)}M` : fe >= 1e5 ? `${(fe / 1e6).toFixed(1)}M` : `${(fe / 1e3).toFixed(1)}k`
const hoursFor = (prices: Prices, { parts, fePerTick }: Goal) => total(prices, parts) / fePerTick / TICKS_PER_HOUR
const table = (head: string[], rows: string[][]): string[] =>
  [head, head.map(() => '---'), ...rows].map(cells => `| ${cells.join(' | ')} |`)

const goalTable = (factories: Priced[]): string[] => table(
  ['Goal', 'FE/t by then', ...factories.map(({ name }) => name)],
  GOALS.map(goal => [goal.name, goal.fePerTick.toLocaleString('en'), ...factories.map(({ prices }) => {
    const hours = hoursFor(prices, goal)
    return Number.isFinite(hours) ? `${amount(total(prices, goal.parts))}, ${hours.toFixed(1)} h` : ''
  })]))

// The hours each optimization saves an ordinary factory by itself
const optimizationTable = (pack: Pack, ordinary: Prices): string[] => table(
  ['Optimization', 'After', ...GOALS.map(({ name }) => name)],
  OPTIMIZATIONS.map(optimization => {
    const prices = priced(pack)(improved(optimization.name, [optimization])).prices
    return [optimization.name, optimization.after, ...GOALS.map(goal => {
      const saved = hoursFor(ordinary, goal) - hoursFor(prices, goal)
      return saved < 0.05 ? '' : saved.toFixed(1)
    })]
  }))

// Costs in each factory, by the first one's route
const breakdown = (factories: Priced[]) => (item: string): string[] => {
  const prices = factories[0]?.prices, price = prices?.get(item)
  if (prices === undefined || price === undefined) return [`${item} has no price`]
  const costs = (part: Part) => factories.map(factory => amount(total(factory.prices, [part])))
  const hours = [...machineHours(prices, [{ item, count: 1 }])].filter(([, time]) => time >= 0.05).toSorted((a, b) => b[1] - a[1])
  return [
    `${item}: ${price.how}`,
    ...table(['Part', ...factories.map(({ name }) => name)], [
      ['Everything', ...costs({ item, count: 1 })],
      ...price.parts.toSorted((a, b) => total(prices, [b]) - total(prices, [a]))
        .map(part => [`${Number(part.count.toFixed(2))} ${part.item}`, ...costs(part)]),
    ]),
    `Machine-hours: ${hours.map(([machine, time]) => `${machine} ${time.toFixed(1)}`).join(', ') || 'under 0.1'}`,
    '',
  ]
}

const priced = (pack: Pack) => (factory: Factory): Priced =>
  ({ name: factory.name, prices: cheapestPrices(offersFor(factory, pack)) })

const [file, ...items] = process.argv.slice(2)
if (file === undefined) throw new Error('Usage: node tools/progression/main.ts <progression.json> [item...]')
const pack = readPack(readFileSync(file, 'utf8'))
// The last buys everything with EMC, to compare
const factories = [...FACTORIES.map(priced(pack)), { name: 'Condensed', prices: cheapestPrices(condensed(pack.emc)) }]
console.log((items.length > 0
  ? items.flatMap(breakdown(factories))
  : [...goalTable(factories), '', ...optimizationTable(pack, priced(pack)(ORDINARY).prices)]).join('\n'))
