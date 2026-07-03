/**
 * InsForge client singleton.
 *
 * Production uses `createBrowserClient` from `@insforge/sdk/ssr` so sessions
 * persist in first-party cookies and refresh through `/api/auth/refresh`.
 * Development keeps the direct SDK client for local Vite without serverless routes.
 */
import { createClient } from '@insforge/sdk'
import { createBrowserClient } from '@insforge/sdk/ssr'

const baseUrl = import.meta.env.VITE_INSFORGE_URL ?? 'http://localhost:7130'
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY

if (import.meta.env.DEV && !import.meta.env.VITE_INSFORGE_URL) {
  console.warn(
    '[InsForge] VITE_INSFORGE_URL is not set. ' +
    'Copy .env.example → .env.local and fill in your project URL.'
  )
}

const clientConfig = { baseUrl, anonKey }

/** Full SDK client used for dev auth mutations and shared database access patterns. */
const sdkClient = createClient(clientConfig)

/** Browser-facing client: SSR cookie client in production, direct SDK in development. */
export const insforge = import.meta.env.PROD
  ? createBrowserClient(clientConfig)
  : sdkClient

/** Dev-only auth mutations (signInWithOAuth, signOut). Production uses /api/auth routes. */
export const devAuth = sdkClient.auth

/** Whether OAuth and sign-out go through same-origin Vercel auth routes. */
export const useServerAuthRoutes = import.meta.env.PROD

export function getAppOrigin(): string {
  return (import.meta.env.VITE_APP_URL ?? window.location.origin).replace(/\/$/, '')
}
