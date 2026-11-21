import test from 'node:test'
import assert from 'node:assert/strict'
import { ACCENT_THEMES, DEFAULT_ACCENT, onAccent } from '../src/lib/theme.ts'

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/.{2}/g).map((part) => parseInt(part, 16) / 255)
  const linear = (value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

test('white is the default and all eleven accents have readable foreground contrast', () => {
  assert.equal(DEFAULT_ACCENT, '#FFFFFF')
  assert.equal(ACCENT_THEMES.length, 11)
  for (const { color } of ACCENT_THEMES) {
    const foreground = onAccent(color)
    const values = [luminance(color), luminance(foreground)].sort((a, b) => b - a)
    assert.ok((values[0] + 0.05) / (values[1] + 0.05) >= 4.5, `${color} contrast is too low`)
  }
})
