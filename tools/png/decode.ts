// Decodes the PNGs mods ship as item textures: up to 8 bits a channel, with a palette or RGBA, not interlaced.
import { inflateSync } from 'node:zlib'
import type { Pixel } from './index.ts'

type Chunk = { type: string; data: Buffer }

const PALETTE = 3, RGBA = 6

const chunksOf = (file: Buffer): Chunk[] => {
  const chunks: Chunk[] = []
  for (let at = 8; at < file.length;) {
    const length = file.readUInt32BE(at)
    chunks.push({ type: file.toString('latin1', at + 4, at + 8), data: file.subarray(at + 8, at + 8 + length) })
    at += length + 12
  }
  return chunks
}
const dataOf = (chunks: Chunk[], type: string): Buffer => Buffer.concat(chunks.filter(chunk => chunk.type === type).map(chunk => chunk.data))

const paeth = (left: number, up: number, corner: number): number => {
  const guess = left + up - corner
  const [a, b, c] = [Math.abs(guess - left), Math.abs(guess - up), Math.abs(guess - corner)]
  return a <= b && a <= c ? left : b <= c ? up : corner
}
// Each row's bytes, with its filter undone. `step` is the bytes in a pixel.
const unfiltered = (raw: Buffer, height: number, stride: number, step: number): number[][] => {
  const rows: number[][] = []
  for (let y = 0; y < height; y++) {
    const start = y * (stride + 1)
    const filter = raw[start] ?? 0
    const above = rows[y - 1] ?? []
    const row: number[] = []
    for (let i = 0; i < stride; i++) {
      const left = row[i - step] ?? 0, up = above[i] ?? 0, corner = above[i - step] ?? 0
      const guesses = [0, left, up, (left + up) >> 1, paeth(left, up, corner)]
      row.push(((raw[start + 1 + i] ?? 0) + (guesses[filter] ?? 0)) & 255)
    }
    rows.push(row)
  }
  return rows
}

export const decoded = (file: Buffer): ((x: number, y: number) => Pixel) => {
  const chunks = chunksOf(file)
  const header = dataOf(chunks, 'IHDR'), colours = dataOf(chunks, 'PLTE'), alphas = dataOf(chunks, 'tRNS')
  const width = header.readUInt32BE(0), height = header.readUInt32BE(4)
  const [depth = 0, kind = 0, , , interlaced = 0] = header.subarray(8)
  if (interlaced || !(kind === PALETTE && depth <= 8 || kind === RGBA && depth === 8)) throw new Error(`Can't read a PNG of colour type ${kind} and depth ${depth}`)
  const bits = kind === RGBA ? 32 : depth
  const rows = unfiltered(inflateSync(dataOf(chunks, 'IDAT')), height, Math.ceil(width * bits / 8), Math.max(1, bits / 8))
  return (x, y) => {
    const row = rows[y] ?? []
    if (kind === RGBA) {
      const [r = 0, g = 0, b = 0, a = 0] = row.slice(x * 4, x * 4 + 4)
      return a > 0 ? { r, g, b } : undefined
    }
    const index = ((row[Math.floor(x * depth / 8)] ?? 0) >> (8 - depth - (x * depth) % 8)) & ((1 << depth) - 1)
    const [r = 0, g = 0, b = 0] = colours.subarray(index * 3, index * 3 + 3)
    return (alphas[index] ?? 255) > 0 ? { r, g, b } : undefined
  }
}
