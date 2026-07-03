/**
 * InsForge client singleton.
 *
 * Environment variables (set in .env.local — never commit secrets):
 *   VITE_INSFORGE_URL      — your project URL, e.g. https://my-app.us-east.insforge.app
 *   VITE_INSFORGE_ANON_KEY — the public anon key from the InsForge dashboard
 *
 * The anon key is safe to expose in the browser bundle; it only grants access
 * to rows permitted by your RLS policies.  All privileged operations require
 * an authenticated user JWT, which the SDK manages automatically via the
 * httpOnly refresh cookie.
 */
import { createClient } from '@insforge/sdk'

if (import.meta.env.DEV && !import.meta.env.VITE_INSFORGE_URL) {
  console.warn(
    '[InsForge] VITE_INSFORGE_URL is not set. ' +
    'Copy .env.example → .env.local and fill in your project URL.'
  )
}

export const insforge = createClient({
  baseUrl: import.meta.env.VITE_INSFORGE_URL ?? 'http://localhost:7130',
  anonKey: import.meta.env.VITE_INSFORGE_ANON_KEY,
})
