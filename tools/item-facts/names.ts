// What the mod calls its items, and what its own text says about them.
import type { Library } from './library.ts'

type Entry = { key: string; text: string }

const MAX_TEXTS = 7_000

const entries = (lib: Library): Entry[] => lib.docs.filter(({ path }) => path.endsWith('/en_us.json') && !path.startsWith('vanilla/')).flatMap(({ text }) => {
  const found: unknown = JSON.parse(text)
  return typeof found === 'object' && found !== null ? Object.entries(found).flatMap(([key, value]) => typeof value === 'string' ? [{ key, text: value }] : []) : []
})

export const itemNames = (lib: Library): string[] =>
  [...new Set(entries(lib).filter(({ key }) => /^(item|block)\.\w+\.\w+$/.test(key)).map(({ text }) => text))]

// A routing_table_book's manual is under routing_table, and a relay_mk1's text under relay.
const stems = (id: string): string[] => {
  const words = id.split('_'), last = words.at(-1) ?? ''
  return words.length > 2 || (words.length > 1 && /\d$/.test(last)) ? [id, words.slice(0, -1).join('_')] : [id]
}

// Everything the game says about these items: tooltips, screens and manuals.
export const textsAbout = (lib: Library, ids: string[]): string => {
  const about = new RegExp(`(^|[._])(${[...new Set(ids.flatMap(stems))].join('|')})([._]|$)`)
  return entries(lib).filter(({ key }) => about.test(key) && !/^(advancements?|subtitles|config)\./.test(key)).map(({ key, text }) => `${key}: ${text}`).join('\n').slice(0, MAX_TEXTS)
}

// Names in a line that skip a word of the real one, like Signal Surveyor for the Signal Block Surveyor.
export const wrongNames = (names: string[], line: string): string[] =>
  (line.match(/\b[A-Z][a-z]+(?: [A-Z][a-z]+)+\b/g) ?? []).flatMap(phrase => {
    if (names.some(name => name.includes(phrase))) return []
    const real = names.find(name => phrase.split(' ').every(word => name.split(' ').includes(word)))
    return real === undefined ? [] : [`"${phrase}" is called ${real}`]
  })
