// Groups similar items, so the model reads their shared code once and words them alike.
import type { Item } from './catalog.ts'

// The first is the batch's name.
export type Batch = Item[]
// Most is how many go in one batch.
type Key = { of: (item: Item) => string[]; most: number }

const words = ({ id }: Item) => id.replace(/_?(t|tier|mk)?\d+$/, '').split('_')
const isCode = (name: string) => name.includes('/')

// What makes two items similar, most telling first: the same class, the same kind of thing, like two rails, then the
// same material or machine.
const KEYS: Key[] = [
  { of: ({ classes }) => classes.slice(0, 1).filter(name => !isCode(name)), most: 6 },
  // These share less code, so fewer fit.
  { of: item => words(item).slice(-1), most: 3 },
  { of: item => words(item).slice(0, 1), most: 3 },
]

// As even as they come, so none is left with one item.
const chunks = (items: Item[], most: number): Batch[] => {
  const size = Math.ceil(items.length / Math.ceil(items.length / most))
  return items.flatMap((_, index) => index % size === 0 ? [items.slice(index, index + size)] : [])
}

const group = (items: Item[], keys: Key[]): Batch[] => {
  const [key, ...rest] = keys
  if (!key) return items.map(item => [item])
  const groups = Map.groupBy(items, item => key.of(item)[0] ?? item.id)
  const alone = [...groups.values()].filter(found => found.length === 1).flat()
  return [...[...groups.values()].filter(found => found.length > 1).flatMap(found => chunks(found, key.most)), ...(alone.length ? group(alone, rest) : [])]
}

export const batches = (items: Item[]): Batch[] => group(items, KEYS)
