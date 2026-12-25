import { createClient, type User } from '@supabase/supabase-js'

const url = import.meta.env.NEXT_PUBLIC_SUPABASE_URL
const key = import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
if (!url || !key) throw new Error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.')

type ServerSession = { user: User; accessToken: string; expiresAt: number }
let session: ServerSession | null = null
let pending: Promise<ServerSession | null> | undefined

export async function getServerSession() {
  if (session && session.expiresAt * 1000 > Date.now() + 60_000) return session
  pending ??= fetch('/api/auth/refresh', { method: 'POST', cache: 'no-store' })
    .then(async response => {
      if (response.status === 401) return session = null
      if (!response.ok) throw new Error('Could not refresh your session.')
      return session = await response.json() as ServerSession
    })
    .finally(() => { pending = undefined })
  return pending
}

export async function signOutServer() {
  const response = await fetch('/api/auth/logout', { method: 'POST' })
  if (!response.ok) throw new Error('Could not sign out.')
  await pending?.catch(() => null)
  session = null
}

export const supabase = createClient(url, key, import.meta.env.PROD
  ? { accessToken: async () => (await getServerSession())?.accessToken ?? null }
  : { auth: { flowType: 'pkce' } })
