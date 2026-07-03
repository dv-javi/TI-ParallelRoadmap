/** Opens the global command palette via the same keyboard shortcut handler. */
export function dispatchOpenCommandPalette() {
  document.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
  )
}
