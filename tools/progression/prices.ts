// The cheapest way to make every item, from the offers a factory has.
import type { Work, Machine } from './machines.ts'
import type { Offer } from './offers.ts'
import type { Choice } from './pack.ts'

export type Part = { item: string; count: number }
// For one of the item: its FE, everything in it included, and the offer it comes from
export type Price = { fe: number; how: string; parts: Part[]; work: Work[] }
export type Prices = Map<string, Price>

const TICKS_PER_HOUR = 72_000
// Ignores rounding, which would keep loops like ingots to blocks to ingots improving forever
const CLOSE = 1 - 1e-9

const cheapest = (prices: Prices, { anyOf, count }: Choice): Part | undefined => {
  const priced = anyOf.flatMap(item => {
    const fe = prices.get(item)?.fe
    return fe === undefined ? [] : [{ item, fe }]
  })
  const best = priced.toSorted((a, b) => a.fe - b.fe)[0]
  return best === undefined ? undefined : { item: best.item, count }
}

const priceOf = (prices: Prices, offer: Offer): Price | undefined => {
  const parts = offer.parts.flatMap(choice => cheapest(prices, choice) ?? [])
  if (parts.length < offer.parts.length) return undefined
  const work = offer.work.reduce((sum, step) => sum + step.fe, 0)
  return { fe: total(prices, parts) + work, how: offer.how, parts, work: offer.work }
}

// Every part has to have a price
export const total = (prices: Prices, parts: Part[]): number =>
  parts.reduce((sum, { item, count }) => sum + (prices.get(item)?.fe ?? Infinity) * count, 0)

// Prices what it can and goes again with those, until nothing gets cheaper
export const cheapestPrices = (offers: Offer[]): Prices => {
  const prices: Prices = new Map()
  for (let improved = true; improved;) {
    improved = false
    for (const offer of offers) {
      const price = priceOf(prices, offer), before = prices.get(offer.item)?.fe ?? Infinity
      if (price === undefined || price.fe >= before * CLOSE) continue
      prices.set(offer.item, price)
      improved = true
    }
  }
  return prices
}

// Hours of one of each machine behind some parts, on their cheapest routes
export const machineHours = (prices: Prices, parts: Part[]): Map<Machine, number> => {
  const known = new Map<string, Map<Machine, number>>()
  const add = (into: Map<Machine, number>, from: Map<Machine, number>, times: number) =>
    from.forEach((hours, machine) => into.set(machine, (into.get(machine) ?? 0) + hours * times))
  const behind = (item: string): Map<Machine, number> => {
    const before = known.get(item)
    if (before !== undefined) return before
    const hours = new Map<Machine, number>(), price = prices.get(item)
    price?.work.forEach(({ machine, ticks }) => hours.set(machine, (hours.get(machine) ?? 0) + ticks / TICKS_PER_HOUR))
    price?.parts.forEach(part => add(hours, behind(part.item), part.count))
    known.set(item, hours)
    return hours
  }
  const hours = new Map<Machine, number>()
  parts.forEach(part => add(hours, behind(part.item), part.count))
  return hours
}
