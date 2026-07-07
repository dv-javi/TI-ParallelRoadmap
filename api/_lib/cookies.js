/** @param {string | null} header */
function parseCookieHeader(header) {
  const map = new Map()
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

/** @param {string} name @param {string} value @param {Record<string, unknown>} [options] */
function serializeCookie(name, value, options = {}) {
  const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`]
  if (options.maxAge !== undefined) parts.push(`Max-Age=${options.maxAge}`)
  if (options.domain) parts.push(`Domain=${options.domain}`)
  if (options.path) parts.push(`Path=${options.path}`)
  if (options.expires instanceof Date) parts.push(`Expires=${options.expires.toUTCString()}`)
  if (options.httpOnly) parts.push('HttpOnly')
  if (options.secure) parts.push('Secure')
  if (options.sameSite) {
    const sameSite = String(options.sameSite).charAt(0).toUpperCase() + String(options.sameSite).slice(1)
    parts.push(`SameSite=${sameSite}`)
  }
  return parts.join('; ')
}

/** @param {Request} request */
export function createRequestCookies(request) {
  const cookies = parseCookieHeader(request.headers.get('cookie'))
  return {
    /** @param {string} name */
    get(name) {
      return cookies.get(name) ?? null
    },
  }
}

/** @param {Headers} headers */
export function createResponseCookies(headers) {
  return {
    /** @param {string} name @param {string} value @param {Record<string, unknown>} [options] */
    set(name, value, options = {}) {
      headers.append('Set-Cookie', serializeCookie(name, value, options))
    },
  }
}

export const PKCE_VERIFIER_COOKIE = 'insforge_code_verifier'

/** @param {Headers} headers @param {string} verifier */
export function setPkceVerifierCookie(headers, verifier) {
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

/** @param {Headers} headers */
export function clearPkceVerifierCookie(headers) {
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
