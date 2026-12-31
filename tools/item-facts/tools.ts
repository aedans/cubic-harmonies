// The tools the model works with, named and shaped like Claude Code's, which models are trained on. Source files can
// only be read, and only the files of its task can be written.
import type { Tool, ToolCall } from '../local-model/index.ts'
import { findDoc, mixinsFor, numbered } from './library.ts'
import type { Doc, Library } from './library.ts'
import { fields, parseJson } from './reply.ts'

export type Texts = Map<string, string>
export type Used =
  // Key tells calls apart, so a repeated one is noticed.
  | { kind: 'shown'; key: string; text: string }
  | { kind: 'written'; files: Texts; name: string }
  | { kind: 'refused'; reason: string }
type Input = Map<string, unknown>

const MAX_LINES = 600
const MAX_MATCHES = 80
const MAX_PATHS = 100

const input = (properties: { [name: string]: unknown }, required: string[]) =>
  ({ type: 'object', properties, required, additionalProperties: false })
const string = (description: string) => ({ type: 'string', description })
const integer = (description: string) => ({ type: 'integer', description })

export const TOOLS: Tool[] = [
  {
    name: 'Read',
    description: `Reads a file. Returns up to ${MAX_LINES} lines, each starting with its line number and a tab, which aren't part of the file. For a class the modpack changes, its changes follow.`,
    parameters: input({
      file_path: string('The path of the file, or just the name of a class'),
      offset: integer('The line to start from. Only for files too long to read at once'),
      limit: integer('How many lines to read'),
    }, ['file_path']),
  },
  {
    name: 'Grep',
    description: 'Searches the contents of every file with a regular expression, and shows the matching lines with the lines around them.',
    parameters: input({
      pattern: string('The regular expression to search for'),
      path: string('Only search files whose path contains this'),
      '-C': integer('How many lines to show around each match, 3 otherwise'),
      '-i': { type: 'boolean', description: 'Ignore case' },
      output_mode: { type: 'string', enum: ['content', 'files_with_matches'], description: 'Show the lines, or only the paths of the files. Lines otherwise' },
    }, ['pattern']),
  },
  {
    name: 'Glob',
    description: 'Lists the files whose path matches a pattern, like "**/*Pedestal*.java".',
    parameters: input({ pattern: string('The pattern to match paths against') }, ['pattern']),
  },
  {
    name: 'Write',
    description: 'Writes a file under notes/, replacing it if it exists, and says what is wrong with it.',
    parameters: input({ file_path: string('The path of the file, like notes/shared.json'), content: string('The whole JSON of the file') }, ['file_path', 'content']),
  },
  {
    name: 'Edit',
    description: 'Replaces text in a file under notes/. Use it to change part of a file instead of writing it again. old_string has to match exactly, and only once unless replace_all is true.',
    parameters: input({
      file_path: string('The path of the file'),
      old_string: string('The text to replace'),
      new_string: string('The text to put in its place'),
      replace_all: { type: 'boolean', description: 'Replace every occurrence' },
    }, ['file_path', 'old_string', 'new_string']),
  },
]

const text = (from: Input, key: string): string | undefined => {
  const value = from.get(key)
  return typeof value === 'string' ? value : undefined
}
const count = (from: Input, key: string): number | undefined => {
  const value = from.get(key)
  return typeof value === 'number' && value >= 0 ? Math.floor(value) : undefined
}

const pattern = (source: string, flags: string): RegExp | undefined => {
  try {
    return new RegExp(source, flags)
  } catch {
    return undefined
  }
}

const refused = (reason: string): Used => ({ kind: 'refused', reason })

const read = (lib: Library, from: Input): Used => {
  const path = text(from, 'file_path') ?? ''
  const doc = findDoc(lib, path)
  if (!doc) return refused(`There is no file ${path}. It may be part of the game or another mod. Use Glob or Grep to find what there is.`)
  const offset = count(from, 'offset') ?? 1, limit = Math.min(count(from, 'limit') ?? MAX_LINES, MAX_LINES)
  const changes = offset > 1 ? [] : mixinsFor(lib, doc)
  return {
    kind: 'shown',
    key: `Read ${doc.path} ${offset} ${limit}`,
    text: [numbered(doc, offset, limit), ...changes.map(mixin => `The modpack changes this class with ${mixin.path}:\n${numbered(mixin, 1, limit)}`)].join('\n\n'),
  }
}

// Line numbers with a colon for matches and a dash for the lines around them, like grep.
const matches = (doc: Doc, wanted: RegExp, around: number): string[] => {
  const lines = doc.text.split('\n')
  const hits = lines.flatMap((line, index) => wanted.test(line) && !line.startsWith('import ') ? [index] : [])
  const shown = [...new Set(hits.flatMap(hit => Array.from({ length: 2 * around + 1 }, (_, step) => hit - around + step)))].filter(index => index in lines)
  return shown.length ? [doc.path, ...shown.map(index => `${index + 1}${hits.includes(index) ? ':' : '-'}${(lines[index] ?? '').slice(0, 300)}`)] : []
}

const grep = (lib: Library, from: Input): Used => {
  const source = text(from, 'pattern') ?? '', path = text(from, 'path')?.replace(/^\.?\/|\*+/g, '') ?? '', around = Math.min(count(from, '-C') ?? 3, 20)
  const wanted = source === '' ? undefined : pattern(source, from.get('-i') === true ? 'i' : '')
  if (!wanted) return refused(`"${source}" isn't a regular expression. Escape brackets with a backslash.`)
  const docs = lib.docs.filter(doc => doc.path.includes(path))
  const names = from.get('output_mode') === 'files_with_matches'
  const found = names
    ? docs.filter(doc => wanted.test(doc.text)).map(doc => doc.path)
    : docs.flatMap(doc => matches(doc, wanted, around))
  const most = names ? MAX_PATHS : MAX_MATCHES * 2
  return {
    kind: 'shown',
    key: `Grep ${source} ${path} ${around} ${names}`,
    text: found.length === 0 ? 'No matches' : [...found.slice(0, most), ...found.length > most ? [`[${found.length - most} more lines: search for something narrower]`] : []].join('\n'),
  }
}

const glob = (lib: Library, from: Input): Used => {
  const source = text(from, 'pattern') ?? ''
  const wanted = pattern(`(^|/)${source.replace(/[.+^$()|[\]\\]/g, '\\$&').replace(/\*\*\/?|\*|\?|\{([^}]*)\}/g, (found, choices: string | undefined) =>
    choices !== undefined ? `(${choices.replaceAll(',', '|')})` : found.startsWith('**') ? '.*' : found === '*' ? '[^/]*' : '[^/]')}$`, 'i')
  const paths = wanted ? lib.docs.map(doc => doc.path).filter(path => wanted.test(path)) : []
  return {
    kind: 'shown',
    key: `Glob ${source}`,
    text: paths.length === 0 ? 'No files found' : [...paths.slice(0, MAX_PATHS), ...paths.length > MAX_PATHS ? [`[${paths.length - MAX_PATHS} more]`] : []].join('\n'),
  }
}

const noteName = (names: string[], path: string): string | undefined =>
  names.find(name => path === name || path === `${name}.json` || path.endsWith(`notes/${name}.json`))

const write = (names: string[], files: Texts, from: Input): Used => {
  const path = text(from, 'file_path') ?? '', content = from.get('content')
  const name = noteName(names, path)
  if (name === undefined) return refused(`Only these can be written: ${names.map(each => `notes/${each}.json`).join(', ')}`)
  // Some models send the JSON itself instead of its text.
  return { kind: 'written', name, files: new Map([...files, [name, typeof content === 'string' ? content : JSON.stringify(content, null, 1)]]) }
}

const edit = (names: string[], files: Texts, from: Input): Used => {
  const path = text(from, 'file_path') ?? '', old = text(from, 'old_string') ?? '', fresh = text(from, 'new_string') ?? ''
  const name = noteName(names, path)
  const before = name === undefined ? undefined : files.get(name)
  if (name === undefined || before === undefined) return refused(`${path} doesn't exist yet. Use Write to create it.`)
  const found = old === '' ? 0 : before.split(old).length - 1
  if (found === 0) return refused(`old_string isn't in ${path}. It's now:\n${before}`)
  if (found > 1 && from.get('replace_all') !== true) return refused(`old_string is in ${path} ${found} times. Give more of the text around it, or set replace_all.`)
  return { kind: 'written', name, files: new Map([...files, [name, before.split(old).join(fresh)]]) }
}

export const isWriting = ({ name }: ToolCall): boolean => name === 'Write' || name === 'Edit'

export const useTool = (lib: Library, names: string[], files: Texts, { name, input: given }: ToolCall): Used => {
  const from = fields(parseJson(given))
  if (from.size === 0) return refused("The input isn't valid JSON.")
  switch (name) {
    case 'Read': {
      const note = noteName(names, text(from, 'file_path') ?? '')
      const own = note === undefined ? undefined : files.get(note)
      return own === undefined ? read(lib, from) : { kind: 'shown', key: `Read ${note} ${own}`, text: own }
    }
    case 'Grep': return grep(lib, from)
    case 'Glob': return glob(lib, from)
    case 'Write': return write(names, files, from)
    case 'Edit': return edit(names, files, from)
    default: return refused(`There is no tool ${name}. There are ${TOOLS.map(tool => tool.name).join(', ')}.`)
  }
}
