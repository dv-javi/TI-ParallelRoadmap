import { createServerClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr'

export function serverClient(request, headers) {
  const cookies = new Map(parseCookieHeader(request.headers.get('cookie') ?? '').map(({name, value}) => [name, value]))
  headers.set('Cache-Control', 'private, no-store')
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookieOptions: { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' },
    cookies: {
      getAll: () => Array.from(cookies, ([name, value]) => ({ name, value })),
      setAll(changes) {
        for (const { name, value, options } of changes) {
          cookies.set(name, value)
          headers.append('Set-Cookie', serializeCookieHeader(name, value, options))
        }
      },
    },
  })
}
