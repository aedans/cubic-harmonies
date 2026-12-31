// Reads the JSON that comes from the model or from saved files.

type Fields = Map<string, unknown>

export const fields = (value: unknown): Fields => new Map(typeof value === 'object' && value !== null ? Object.entries(value) : [])

export const texts = (value: unknown): string[] | undefined =>
  Array.isArray(value) && value.every(item => typeof item === 'string') ? value : undefined

// Every item read with the same function, or nothing if one can't be.
export const all = <T>(value: unknown, read: (item: unknown) => T | undefined): T[] | undefined => {
  if (!Array.isArray(value)) return undefined
  const items = value.map(read).filter(item => item !== undefined)
  return items.length === value.length ? items : undefined
}

export const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}
