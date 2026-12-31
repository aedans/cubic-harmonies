// All of a mod's code that decides what its items do, for a model with room to have it in front of it from the start. It's
// the same for every batch and comes first, so the server only reads it once.
import { className } from './library.ts'
import type { Doc, Library } from './library.ts'

export type Whole = { text: string; paths: string[]; left: string[] }

// Bundled libraries, and code about recipes, screens, commands, other mods and the like.
const DECIDES_NOTHING = /(shaded|datagen|\/data\/|recipe|integration|compat|\/jei\/|\/emi\/|creativetab|advancement|model|render|\/client\/|\/gui\/|lang|loot|command|mappers|\/emc\/|\/api\/|\/impl\/|utils\/text|translations|registrat|registries|package-info)/i

const withoutImports = (text: string) => text.replace(/^(import|package) .*\n/gm, '').replace(/\n{2,}/g, '\n')

export const whole = (lib: Library): Whole => {
  const java = lib.docs.filter(({ path }) => path.endsWith('.java') && !path.startsWith('vanilla/') && !path.startsWith('pack/'))
  const [shown, left] = [java.filter(({ path }) => !DECIDES_NOTHING.test(path)), java.filter(({ path }) => DECIDES_NOTHING.test(path))]
  const changes = [...new Set(java.flatMap(({ path }) => lib.mixins.get(className(path)) ?? []))]
  const show = ({ path, text }: Doc) => `=== ${path}\n${withoutImports(text)}`
  return {
    paths: [...shown, ...changes].map(({ path }) => path),
    left: left.map(({ path }) => path),
    text: [
      "The mod's code, without its imports. Recipes, screens, registration and the like are left out: Read or Grep for those.",
      ...shown.map(show),
      "The modpack's changes to it. Where one of these changes a class above, this is what happens in the game:",
      ...changes.map(show),
    ].join('\n\n'),
  }
}

export const decides = ({ path }: Doc): boolean => path.startsWith('pack/') || path.endsWith('.java') && !path.startsWith('vanilla/') && !DECIDES_NOTHING.test(path)
const kept = new Map<Doc, string>()
export const codeOf = (doc: Doc): string => {
  const before = kept.get(doc)
  if (before !== undefined) return before
  const code = `=== ${doc.path}\n${withoutImports(doc.text)}`
  kept.set(doc, code)
  return code
}

// What a part's batches start from: its code, the pack's changes to it, and the pack's own classes those call.
export const promptFor = (docs: Doc[]): string => {
  const isPack = ({ path }: Doc) => path.startsWith('pack/')
  return [
    "The mod's code that these items use, without its imports.",
    ...docs.filter(doc => !isPack(doc)).map(codeOf),
    "The modpack's own code. Its mixins change the classes above, and what they do is what happens in the game:",
    ...docs.filter(isPack).map(codeOf),
  ].join('\n\n')
}
