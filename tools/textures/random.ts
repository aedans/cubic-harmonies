// Repeatable randomness, so that a texture comes out the same every time.

export type Random = () => number

// Mulberry32: numbers from 0 to 1.
export const random = (seed: number): Random => {
  let state = seed
  return () => {
    state = (state + 0x6D2B79F5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}
