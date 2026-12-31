// Finds code that a prompt left out: the settings and key handling nearly every item depends on, and what a draft says
// it couldn't settle without.
import { className } from './library.ts'
import type { Doc, Library } from './library.ts'
import { codeOf } from './whole.ts'

const MAX_WHOLE = 9_000
const AROUND = 14
const MAX_SETTINGS = 8_000
const MAX_TEXTS = 9_000

const lines = ({ text }: Doc) => text.split('\n')
const isScreen = (path: string) => /\/(client|datagen|jei|emi)\//.test(path)

// Where a mod defines the settings that this code reads, with their defaults.
export const settingsFor = (lib: Library, docs: Doc[]): string => {
  const words = new Set(docs.flatMap(({ text }) => text.match(/\w+/g) ?? []))
  const found = lib.docs.filter(({ path }) => /config/i.test(path) && path.endsWith('.java') && !docs.some(doc => doc.path === path)).flatMap(doc =>
    lines(doc).flatMap(line => /\.define\w*\(/.test(line) && [...line.matchAll(/"(\w+)"/g)].some(([, name = '']) => words.has(name)) ? [`${doc.path}: ${line.trim().slice(0, 260)}`] : []))
  return found.join('\n').slice(0, MAX_SETTINGS)
}

export const keyHandlers = (lib: Library, docs: Doc[]): Doc[] =>
  lib.docs.filter(doc => /(KeyPress|KeyInput|KeyHandler|KeyBind)\w*\.java$/i.test(doc.path) && !docs.includes(doc) && codeOf(doc).length < MAX_WHOLE).slice(0, 2)

// A class, or for a long one only the parts about the names in question.
const partOf = (doc: Doc, names: Set<string>): string => {
  if (codeOf(doc).length <= MAX_WHOLE) return codeOf(doc)
  const all = lines(doc), own = className(doc.path)
  const hits = all.flatMap((line, index) => !line.startsWith('import ') && (line.match(/\w+/g) ?? []).some(word => word !== own && names.has(word)) ? [index] : [])
  const near = [...new Set((hits.length ? hits : [all.findIndex(line => /\bclass\b/.test(line))]).flatMap(hit => Array.from({ length: 2 * AROUND + 1 }, (_, step) => hit - AROUND + step)))]
  return `=== ${doc.path}, only the parts that matter\n${near.filter(index => index in all).map(index => all[index]).join('\n').slice(0, MAX_WHOLE)}`
}

// The game's text behind the lang keys in some code, like the pages of a manual.
const textsIn = (lib: Library, code: string): string => {
  const keys = [...new Set([...code.matchAll(/"([a-z][\w.]{7,})"/g)].map(([, key = '']) => key))].filter(key => /[._]/.test(key))
  const found = lib.docs.filter(({ path }) => path.endsWith('/en_us.json')).flatMap(({ text }) => {
    const entries: unknown = JSON.parse(text)
    return typeof entries === 'object' && entries !== null ? Object.entries(entries) : []
  }).filter(([name, value]) => typeof value === 'string' && keys.some(key => name === key || name.startsWith(key) || name.includes(`.${key}`)))
  return found.map(([name, value]) => `${name}: ${value}`).join('\n').slice(0, MAX_TEXTS)
}

// Classes that call a method, for when what's unclear is who uses it. Items first, since a player holds those.
const callersOf = (lib: Library, method: string): Doc[] => {
  const call = new RegExp(`\\.${method}\\(`)
  const isItem = ({ path }: Doc) => Number(/item/i.test(className(path)))
  return lib.docs.filter(doc => doc.path.endsWith('.java') && !doc.path.startsWith('vanilla/') && !isScreen(doc.path) && call.test(doc.text)).sort((a, b) => isItem(b) - isItem(a)).slice(0, 2)
}

// "the Signal Tuner" is SignalTunerItem.
const calledLike = (lib: Library, phrase: string): Doc[] => {
  const squeezed = phrase.replace(/\W/g, '')
  return [...lib.classes].filter(([name, { path }]) => name.includes(squeezed) && !isScreen(path)).sort(([a], [b]) => a.length - b.length).map(([, doc]) => doc).slice(0, 2)
}

// The code for what a draft lists as unsure, most often named first, as much as fits.
export const missingCode = (lib: Library, vanilla: Map<string, Doc>, unsure: string[], known: Doc[], most: number): { text: string; names: string[] } => {
  const words = unsure.flatMap(line => line.match(/\b\w{4,}\b/g) ?? []), names = new Set(words.filter(word => /[a-z][A-Z]|^[A-Z]|_/.test(word)))
  const pack = new Map(lib.pack.filter(({ path }) => path.endsWith('.java')).map(doc => [className(doc.path), doc]))
  const count = (name: string) => words.filter(word => word === name).length
  const docs = [...names].sort((a, b) => count(b) - count(a)).flatMap(name => {
    const doc = lib.classes.get(name) ?? pack.get(name) ?? vanilla.get(name)
    return doc && !known.includes(doc) && !isScreen(doc.path) ? [doc, ...lib.mixins.get(name) ?? []] : []
  })
  const phrases = unsure.flatMap(line => line.match(/\b[A-Z][a-z]+(?: [A-Z][a-z]+)+\b/g) ?? [])
  const further = [...phrases.flatMap(phrase => calledLike(lib, phrase)), ...[...names].filter(name => /^[a-z]/.test(name)).flatMap(name => callersOf(lib, name))]
  const { parts, taken } = [...new Set([...docs, ...further.filter(doc => !known.includes(doc))])].reduce<{ parts: string[]; taken: string[]; room: number }>(({ parts, taken, room }, doc) => {
    const part = partOf(doc, names)
    return part.length > room ? { parts, taken, room } : { parts: [...parts, part], taken: [...taken, className(doc.path)], room: room - part.length }
  }, { parts: [], taken: [], room: most })
  const texts = textsIn(lib, parts.join('\n'))
  return { text: [...parts, ...texts ? [`The game's own text for these:\n${texts}`] : []].join('\n\n'), names: taken }
}
