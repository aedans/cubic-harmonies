// Encodes an image as an 8-bit RGB PNG.
import { crc32, deflateSync } from 'node:zlib'
import type { Rgb } from './harmonics.ts'

export type Image = { width: number; height: number; at: (x: number, y: number) => Rgb }

const SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex')
const EIGHT_BIT_RGB = [8, 2, 0, 0, 0]

const uint32 = (n: number) => {
  const bytes = Buffer.alloc(4)
  bytes.writeUInt32BE(n)
  return bytes
}
const chunk = (type: string, data: Buffer) => {
  const body = Buffer.concat([Buffer.from(type), data])
  return Buffer.concat([uint32(data.length), body, uint32(crc32(body))])
}

export const png = ({ width, height, at }: Image) => {
  // Each row starts with a 0, for no filter.
  const rows = Array.from({ length: height }, (_, y) =>
    Buffer.from([0, ...Array.from({ length: width }, (_, x) => at(x, y)).flatMap(({ r, g, b }) => [r, g, b])]))
  return Buffer.concat([
    SIGNATURE,
    chunk('IHDR', Buffer.concat([uint32(width), uint32(height), Buffer.from(EIGHT_BIT_RGB)])),
    chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
