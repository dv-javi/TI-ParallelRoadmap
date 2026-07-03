import type { CookieOptions, CookieReader, CookieWriter } from '@insforge/sdk/ssr'

function parseCookieHeader(header: string | null): Map<string, string> {
  const map = new Map<string, string>()
  if (!header) return map

  for (const part of header.split(';')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const name = trimmed.slice(0, eq)
    const rawValue = trimmed.slice(eq + 1)
    try {
      map.set(name, decodeURIComponent(rawValue))
    } catch {
      map.set(name, rawValue)
    }
  }

  return map
}

function serializeCookie(name: string, value: string, options: CookieOptions = {}): string {
  const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`]
  if (options.maxAge !== undefined) parts.push(`Max-Age=${options.maxAge}`)
  if (options.domain) parts.push(`Domain=${options.domain}`)
  if (options.path) parts.push(`Path=${options.path}`)
  if (options.expires) parts.push(`Expires=${options.expires.toUTCString()}`)
  if (options.httpOnly) parts.push('HttpOnly')
  if (options.secure) parts.push('Secure')
  if (options.sameSite) {
    const sameSite = options.sameSite.charAt(0).toUpperCase() + options.sameSite.slice(1)
    parts.push(`SameSite=${sameSite}`)
  }
  return parts.join('; ')
}

export function createRequestCookies(request: Request): CookieReader {
  const cookies = parseCookieHeader(request.headers.get('cookie'))
  return {
    get(name: string) {
      return cookies.get(name) ?? null
    },
  }
}

export function createResponseCookies(headers: Headers): CookieWriter {
  return {
    set(name: string, value: string, options?: CookieOptions) {
      headers.append('Set-Cookie', serializeCookie(name, value, options ?? {}))
    },
  }
}

export const PKCE_VERIFIER_COOKIE = 'insforge_code_verifier'

export function setPkceVerifierCookie(headers: Headers, verifier: string) {
  headers.append(
    'Set-Cookie',
    serializeCookie(PKCE_VERIFIER_COOKIE, verifier, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 600,
    })
  )
}

export function clearPkceVerifierCookie(headers: Headers) {
  headers.append(
    'Set-Cookie',
    serializeCookie(PKCE_VERIFIER_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    })
  )
}
