// Finds the text a mod already shows in its items' tooltips, by the language keys their classes use.
import { catalog } from './catalog.ts'
import { className } from './library.ts'
import type { Doc, Library } from './library.ts'
import { withOwners } from './owners.ts'
import { fields, parseJson } from './reply.ts'

export type Own = { key: string; text: string }

const SHOWS = /\b(appendHoverText|addToTooltip|commonHoverText|getTooltip\w*|addTooltip\w*)\(/
// Vineflower indents a class's members by three spaces and puts a blank line between them.
const MEMBER = /\n\n(?=   \S)/
const FORMAT = /§./g
const ENDINGS = ['.tooltip', '.desc', '.description']
// Numbers and states, like "Capacity: %s mB" or "Bound to: %s", which change with the item.
const LIVE = /^[^%]{0,30}:\s*%|%\d*\$?s?\s*\/|^\W*%/
const WORDS = 3
const PARENTS = 3

export const languageOf = (lib: Library): Map<string, string> => new Map(lib.docs.filter(({ path }) => path.endsWith('/en_us.json'))
  .flatMap(({ text }) => [...fields(parseJson(text))].flatMap(([key, value]) => typeof value === 'string' ? [[key, value]] : [])))

// Railcraft and ProjectE name their keys: Tips.DANGER, PELang.TOOLTIP_EVERTIDE_1.
const constantsOf = (lib: Library): Map<string, string> => new Map(lib.docs.filter(({ path }) => /\/(Translations|PELang)\.java$/.test(path)).flatMap(({ text }) => [
  ...[...text.matchAll(/String (\w+) = Translations\.makeKey\("([\w.]+)", "([\w.]+)"\)/g)].map(([, name = '', type, rest]): [string, string] => [name, `${type}.${'railcraft'}.${rest}`]),
  ...[...text.matchAll(/^ {3}(\w+)\("([\w.]+)", "([\w.]+)"/gm)].map(([, name = '', type, rest]): [string, string] => [name, `${type}.projecte.${rest}`]),
]))

const lineage = (lib: Library, name: string, left = PARENTS): Doc[] => {
  const doc = lib.classes.get(name)
  if (!doc) return []
  const parent = doc.text.match(new RegExp(`class ${className(doc.path)}\\b[^{]*? extends (\\w+)`))?.[1]
  return [doc, ...parent && left ? lineage(lib, parent, left - 1) : []]
}

const saysSomething = (text: string): boolean => {
  const plain = text.replace(FORMAT, '').trim()
  return !LIVE.test(plain) && plain.replace(/%\d*\$?\w/g, '').split(/\s+/).filter(word => /[a-z]{2}/i.test(word)).length >= WORDS
}

export const ownTexts = (lib: Library, mod: string): Map<string, Own[]> => {
  const language = languageOf(lib), constants = constantsOf(lib)
  return new Map(catalog(lib, mod).map(item => withOwners(lib, item)).map(({ id, classes }) => {
    const shown = classes.flatMap(name => lineage(lib, name)).flatMap(({ text }) => text.split(MEMBER).filter(member => SHOWS.test(member))).join('\n')
    const named = [...shown.matchAll(/"([\w.]+)"/g)].map(([, key = '']) => key)
    const constant = [...shown.matchAll(/\b(?:Tips|PELang)\.(\w+)/g)].flatMap(([, name = '']) => constants.get(name) ?? [])
    const byId = ['item', 'block'].flatMap(kind => ENDINGS.map(ending => `${kind}.${mod}.${id}${ending}`))
    const guessed = [`tooltip.${mod}.${id}`, `tips.${mod}.${id}`, `tooltip.help.shift.${id}`, `tooltip.help.ctrl.${id}`]
    const keys = [...new Set([...named, ...constant, ...byId, ...guessed])]
      .flatMap(key => [key, ...[...language.keys()].filter(other => other.startsWith(`${key}.`) && /^\d$/.test(other.slice(key.length + 1)))])
    return [id, keys.flatMap(key => { const text = language.get(key); return text && saysSomething(text) ? [{ key, text }] : [] })]
  }))
}
