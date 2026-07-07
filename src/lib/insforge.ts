/**
 * InsForge client singleton.
 *
 * Production uses `createBrowserClient` from `@insforge/sdk/ssr` so sessions are
 * stored in first-party cookies and refreshed through `/api/auth/refresh`.
 * Development uses the direct browser SDK for local Vite without serverless routes.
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

const sdkClient = createClient(clientConfig)

export const insforge = import.meta.env.PROD
  ? createBrowserClient(clientConfig)
  : sdkClient

/** Dev-only auth mutations. Production OAuth/sign-out use same-origin API routes. */
export const devAuth = sdkClient.auth

/** Production OAuth and session refresh go through Vercel auth routes. */
export const useServerAuthRoutes = import.meta.env.PROD

export function getOAuthRedirectUrl(): string {
  return `${window.location.origin.replace(/\/$/, '')}/auth/callback`
}
