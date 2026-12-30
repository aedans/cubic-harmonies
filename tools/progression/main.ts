// Prices the pack's goals in FE, for an ordinary factory, the best one and one that condenses everything (factories.ts). The
// second Cube should get harder whenever new content makes something cheaper, and nothing else should change
// (docs/PRICING.md, Goals).
//
// Write a dump of the running pack with dump.js first, then run from the pack with:
//   nix develop -c node tools/progression/main.ts <progression.json>            every goal, as PRICING.md's table
//   nix develop -c node tools/progression/main.ts <progression.json> <item>...  what's in each item, and its machine time
import { readFileSync } from 'node:fs'
import { FACTORIES } from './factories.ts'
import { GOALS } from './goals.ts'
import { offersFor } from './offers.ts'
import { readPack } from './pack.ts'
import { cheapestPrices, machineHours, total } from './prices.ts'
import type { Part, Prices } from './prices.ts'

type Priced = { name: string; prices: Prices }

const TICKS_PER_HOUR = 72_000

const amount = (fe: number) =>
  !Number.isFinite(fe) ? '' : fe >= 1e8 ? `${Math.round(fe / 1e6)}M` : fe >= 1e5 ? `${(fe / 1e6).toFixed(1)}M` : `${(fe / 1e3).toFixed(1)}k`
const row = (cells: string[]) => `| ${cells.join(' | ')} |`

const goalTable = (factories: Priced[]): string[] => [
  row(['Goal', 'FE/t by then', ...factories.map(({ name }) => name)]),
  `|${'---|'.repeat(factories.length + 2)}`,
  ...GOALS.map(({ name, fePerTick, parts }) => row([name, fePerTick.toLocaleString('en'), ...factories.map(({ prices }) => {
    const fe = total(prices, parts)
    return Number.isFinite(fe) ? `${amount(fe)}, ${(fe / fePerTick / TICKS_PER_HOUR).toFixed(1)} h` : ''
  })])),
]

const breakdown = (factories: Priced[]) => (item: string): string[] => {
  // The first factory is the one whose route is shown
  const prices = factories[0]?.prices, price = prices?.get(item)
  if (prices === undefined || price === undefined) return [`${item} has no price`]
  const costs = (part: Part) => factories.map(factory => amount(total(factory.prices, [part])))
  const hours = [...machineHours(prices, [{ item, count: 1 }])].filter(([, time]) => time >= 0.05).toSorted((a, b) => b[1] - a[1])
  return [
    `${item}: ${price.how}`,
    row(['Part', ...factories.map(({ name }) => name)]),
    `|${'---|'.repeat(factories.length + 1)}`,
    row(['Everything', ...costs({ item, count: 1 })]),
    ...price.parts.toSorted((a, b) => total(prices, [b]) - total(prices, [a]))
      .map(part => row([`${Number(part.count.toFixed(2))} ${part.item}`, ...costs(part)])),
    `Machine-hours: ${hours.map(([machine, time]) => `${machine} ${time.toFixed(1)}`).join(', ') || 'under 0.1'}`,
    '',
  ]
}

const [file, ...items] = process.argv.slice(2)
if (file === undefined) throw new Error('Usage: node tools/progression/main.ts <progression.json> [item...]')
const pack = readPack(readFileSync(file, 'utf8'))
const factories = FACTORIES.map(factory => ({ name: factory.name, prices: cheapestPrices(offersFor(factory, pack)) }))
console.log((items.length > 0 ? items.flatMap(breakdown(factories)) : goalTable(factories)).join('\n'))
