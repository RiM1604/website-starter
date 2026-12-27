import { expect, test } from 'vitest'
import { nextIndex, palettes } from './palettes'

test('cycles through every palette and wraps around', () => {
  let i = 0
  for (const palette of palettes) {
    expect(palettes[i]).toBe(palette)
    for (const color of palette.colors) expect(color).toMatch(/^#[A-F0-9]{6}$/i)
    i = nextIndex(i)
  }
  expect(i).toBe(0)
})
