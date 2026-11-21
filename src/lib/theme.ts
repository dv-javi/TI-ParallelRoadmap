export const ACCENT_THEMES = [
  { name: 'White', color: '#FFFFFF' },
  { name: 'Red', color: '#E53935' },
  { name: 'Crimson', color: '#DC2626' },
  { name: 'Orange', color: '#F97316' },
  { name: 'Amber', color: '#F59E0B' },
  { name: 'Green', color: '#22C55E' },
  { name: 'Emerald', color: '#10B981' },
  { name: 'Cyan', color: '#06B6D4' },
  { name: 'Blue', color: '#3B82F6' },
  { name: 'Purple', color: '#A855F7' },
  { name: 'Pink', color: '#EC4899' },
] as const

export const DEFAULT_ACCENT = ACCENT_THEMES[0].color

function luminance(hex: string) {
  const rgb = hex.slice(1).match(/.{2}/g)?.map((part) => parseInt(part, 16) / 255) ?? [0, 0, 0]
  const [r, g, b] = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function onAccent(color: string) {
  const lightness = luminance(color)
  return (1.05 / (lightness + 0.05)) > ((lightness + 0.05) / 0.05) ? '#FFFFFF' : '#000000'
}

export function applyAccent(color: string | null | undefined) {
  const selected = ACCENT_THEMES.find((theme) => theme.color.toLowerCase() === color?.toLowerCase())?.color ?? DEFAULT_ACCENT
  const root = document.documentElement
  root.style.setProperty('--user-accent', selected)
  root.style.setProperty('--user-on-accent', onAccent(selected))
}
