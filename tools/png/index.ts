// Encodes an image as an 8-bit PNG: RGB, or RGBA if any of its pixels are transparent.
import { crc32, deflateSync } from 'node:zlib'

export type Rgb = { r: number; g: number; b: number }
// Undefined is transparent.
export type Pixel = Rgb | undefined
export type Image = { width: number; height: number; at: (x: number, y: number) => Pixel }

const SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex')
const EIGHT_BIT_RGB = [8, 2, 0, 0, 0], EIGHT_BIT_RGBA = [8, 6, 0, 0, 0]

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
  const pixels = Array.from({ length: height }, (_, y) => Array.from({ length: width }, (_, x) => at(x, y)))
  const clear = pixels.some(row => row.some(pixel => pixel === undefined))
  const bytes = (pixel: Pixel) => {
    const { r, g, b } = pixel ?? { r: 0, g: 0, b: 0 }
    return clear ? [r, g, b, pixel ? 255 : 0] : [r, g, b]
  }
  // Each row starts with a 0, for no filter.
  const rows = pixels.map(row => Buffer.from([0, ...row.flatMap(bytes)]))
  return Buffer.concat([
    SIGNATURE,
    chunk('IHDR', Buffer.concat([uint32(width), uint32(height), Buffer.from(clear ? EIGHT_BIT_RGBA : EIGHT_BIT_RGB)])),
    chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
