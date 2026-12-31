// Shows a batch's drafts in a few lines, with what needs checking.
import type { Verdict } from './check.ts'
import type { Draft } from './draft.ts'
import type { Files } from './agent.ts'
import type { Rejected } from './evidence.ts'

// Doubtful is missing when the drafts haven't been checked.
export type Report = { drafts: Files<Draft>; rejected: Rejected[]; unsure: string[]; doubtful?: Verdict[] }

const draftLines = ([id, { purpose, numbers, use, changes }]: [string, Draft]): string[] => [
  `${id}: ${purpose}`,
  ...numbers.map(line => `  # ${line}`),
  ...use.map(line => `  > ${line}`),
  ...changes.map(line => `  * ${line}`),
]

export const digest = ({ drafts, rejected, unsure, doubtful }: Report): string => [
  ...[...drafts].flatMap(draftLines),
  ...doubtful ? [] : ['  not checked'],
  ...(doubtful ?? []).map(({ line, items, verdict, working }) =>
    `  x ${verdict}, ${[...drafts.values()].some(({ purpose }) => purpose === line) ? 'but kept' : 'dropped'} from ${items.join(', ')}: ${line} (${working.slice(0, 160)})`),
  ...rejected.map(({ fact }) => `  ! no evidence: ${fact.text}`),
  ...unsure.map(line => `  ? ${line.slice(0, 120)}`),
].join('\n')
