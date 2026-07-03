/**
 * InsForge client singleton.
 *
 * Environment variables (set in .env.local — never commit secrets):
 *   VITE_INSFORGE_URL      — your project URL, e.g. https://my-app.us-east.insforge.app
 *   VITE_INSFORGE_ANON_KEY — the public anon key from the InsForge dashboard
 *
 * The anon key is safe to expose in the browser bundle; it only grants access
 * to rows permitted by your RLS policies. An authenticated user JWT is managed
 * automatically by the SDK via the httpOnly refresh cookie.
 */
import { createClient } from '@insforge/sdk'

const baseUrl = import.meta.env.VITE_INSFORGE_URL ?? 'http://localhost:7130'
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY

if (import.meta.env.DEV && !import.meta.env.VITE_INSFORGE_URL) {
  console.warn(
    '[InsForge] VITE_INSFORGE_URL is not set. ' +
    'Copy .env.example → .env.local and fill in your project URL.'
  )
}

export const insforge = createClient({ baseUrl, anonKey })

/** OAuth redirect target — always use the live browser origin. */
export function getOAuthRedirectUrl(): string {
  return `${window.location.origin.replace(/\/$/, '')}/auth/callback`
}
