/**
 * Removes legacy localStorage keys from the local-only version.
 *
 * Business data (topics, labs, progress…) must live in Supabase only.
 * The only key we intentionally keep is `it-roadmap-ui` (sidebar UI prefs).
 */
const LEGACY_STORAGE_KEYS = [
  'it-career-roadmap-v2',
  'it-career-roadmap',
  'it-roadmap',
] as const

/** Allowed localStorage keys — UI preferences only, never business data. */
export const ALLOWED_UI_STORAGE_KEYS = ['it-roadmap-ui'] as const

export function cleanupLegacyLocalStorage() {
  if (typeof window === 'undefined') return

  for (const key of LEGACY_STORAGE_KEYS) {
    try {
      if (localStorage.getItem(key) !== null) {
        localStorage.removeItem(key)
      }
    } catch {
      // Private browsing or storage quota — ignore
    }
  }
}
