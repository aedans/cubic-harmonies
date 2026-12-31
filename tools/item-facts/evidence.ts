// Checks that the code a fact quotes exists. It can't tell whether the fact reads that code correctly.
import type { Fact } from './facts.ts'
import { findDoc } from './library.ts'
import type { Library } from './library.ts'

// Whether the mod or the pack's own code makes it so.
export type Verified = Fact & { from: 'mod' | 'pack' }
export type Rejected = { fact: Fact; reason: string }
export type Checked = { verified: Verified[]; rejected: Rejected[] }

// Shorter quotes, like "true", are in nearly every file.
const MIN_QUOTE_CHARS = 10

const squeeze = (text: string) => text.replace(/\s+/g, '')

const origin = (lib: Library, fact: Fact): Verified => {
  const doc = findDoc(lib, fact.file)
  return { ...fact, from: doc && lib.pack.includes(doc) ? 'pack' : 'mod' }
}

export const quoteProblem = (lib: Library, file: string, quote: string): string | undefined => {
  const doc = findDoc(lib, file)
  if (!doc) return `there is no file ${file}`
  if (squeeze(quote).length < MIN_QUOTE_CHARS) return 'the quote is too short to show anything'
  // Read shows line numbers, which sometimes get copied along.
  const copied = quote.replace(/^\s*\d+\t/gm, '')
  return squeeze(doc.text).includes(squeeze(copied)) ? undefined : `the quote isn't in ${file}`
}

// The game already shows what things cost, so a tooltip isn't written from those facts.
export const forTooltip = (facts: Verified[]): Verified[] => facts.filter(({ kind }) => kind !== 'cost')

export const checkFacts = (lib: Library, facts: Fact[]): Checked => {
  const checked = facts.map(fact => ({ fact, reason: quoteProblem(lib, fact.file, fact.quote) }))
  return {
    verified: checked.flatMap(({ fact, reason }) => reason === undefined ? [origin(lib, fact)] : []),
    rejected: checked.flatMap(({ fact, reason }) => reason === undefined ? [] : [{ fact, reason }]),
  }
}
