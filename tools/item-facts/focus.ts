// Where a family's behaviour lives when no item in it has a class of its own.
import type { Library } from './library.ts'

type Doc = Library['docs'][number]
type Item = { id: string }

const PREFIX = 'upgrade_'
// Longer files are cut down to the methods that matter.
const WHOLE = 5_000
// Helpers that methods call by name. Their own files are long, so only what's called is shown.
const HELPERS = ['AbilityMethods', 'Helpers', 'ToggleableTool', 'ThingFinder', 'MiningCollect']
// Nearly every ability calls these, and they say nothing about any one of them.
const COMMON = /^(canUseAbility|canUseAbilityAndDurability|damageTool|getAbilityParams|hasAbility|testUseTool|getToolValue|addCooldown|getSetting)$/

const isCode = (doc: Doc): boolean => doc.path.endsWith('.java') && !/\/datagen\/|\/Ability\.java$|\/Registration\.java$/.test(doc.path)

// upgrade_time_protection is TIMEPROTECTION.
const constantOf = (item: Item): string => item.id.replace(PREFIX, '').replaceAll('_', '').toUpperCase()

// A class's methods and fields. Vineflower indents each by three spaces, and a blank line ends it.
const membersOf = (text: string): string[] => text.split(/\n\n(?=   \S)/)

const nameOf = (member: string): string => member.match(/^(?:   @.*\n)*   [^\n(=]*?(\w+)\(/m)?.[1] ?? ''

const callsIn = (text: string): string[] => [...text.matchAll(/(?:\.|::|\b)(\w+)\(|::(\w+)/g)].flatMap(([, called, referred]) => called ?? referred ?? [])

const cut = (doc: Doc, keep: (member: string) => boolean): Doc[] => {
  if (doc.text.length <= WHOLE) return [doc]
  const [head = '', ...members] = membersOf(doc.text), kept = members.filter(keep)
  return kept.length ? [{ path: doc.path, text: [head.slice(0, 600), ...kept].join('\n\n') }] : []
}

// Just Dire Things' upgrades are only names. The abilities they unlock are spread over a few long files and the tools that take them.
export const focusFor = (lib: Library, mod: string, batch: Item[]): Doc[] | undefined => {
  const [ability] = [lib.classes.get('Ability')].flat()
  if (mod !== 'justdirethings' || !ability || !batch.every(item => item.id.startsWith(PREFIX))) return undefined
  const names = batch.map(constantOf)
  const mentions = (text: string): boolean => names.some(name => new RegExp(`Ability\\.${name}\\b`).test(text))
  const entries = ability.text.split(/\n(?=   [A-Z_]+\()/).filter(entry => names.some(name => entry.startsWith(`   ${name}(`)))
  const users = lib.docs.filter(doc => isCode(doc) && mentions(doc.text))
  const using = users.flatMap(doc => cut(doc, mentions)).sort((a, b) => a.text.length - b.text.length)
  const isTool = (doc: Doc): boolean => /\/(tools|armors)\/[A-Z]\w+\.java$/.test(doc.path)
  // What the ability runs, then what that calls.
  const first = new Set(callsIn([...entries, ...using.filter(doc => !isTool(doc)).map(doc => doc.text)].join('\n')).filter(name => !COMMON.test(name)))
  const helpers = HELPERS.flatMap(name => [lib.classes.get(name)].flat()).flatMap(doc => doc ? cut(doc, member => mentions(member) || first.has(nameOf(member))) : [])
  const shown = new Set(helpers.map(doc => doc.path))
  return [{ path: ability.path, text: entries.join('\n') }, ...helpers, ...using.filter(doc => !isTool(doc) && !shown.has(doc.path)), ...using.filter(isTool)]
}
