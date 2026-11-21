/**
 * InsForge client singleton.
 *
 * Production uses `createBrowserClient` from `@insforge/sdk/ssr` so sessions are
 * stored in first-party cookies and refreshed through `/api/auth/refresh`.
 * Development uses the direct browser SDK; production auth uses same-origin Vercel routes.
 */
import { createClient } from '@insforge/sdk'
import { createBrowserClient } from '@insforge/sdk/ssr'
const baseUrl = import.meta.env.VITE_INSFORGE_URL
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY

if (!baseUrl || !anonKey) throw new Error('VITE_INSFORGE_URL and VITE_INSFORGE_ANON_KEY must be configured.')

const clientConfig = { baseUrl, anonKey }
const devClient = import.meta.env.PROD ? null : createClient(clientConfig)
export const insforge = devClient ?? createBrowserClient(clientConfig)

/** Full auth API (OAuth, sign-out): dev only — the production browser client doesn't expose it. */
export const directAuth = devClient?.auth

/** Production OAuth and session refresh go through Vercel auth routes. */
export const useServerAuthRoutes = import.meta.env.PROD

export function getOAuthRedirectUrl(): string {
  return `${window.location.origin.replace(/\/$/, '')}/auth/callback`
}
