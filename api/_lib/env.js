/** @param {import('@vercel/node').VercelRequest} [req] */
export function getAuthEnv() {
  const baseUrl = process.env.VITE_INSFORGE_URL ?? process.env.INSFORGE_URL
  const anonKey = process.env.VITE_INSFORGE_ANON_KEY ?? process.env.INSFORGE_ANON_KEY

  if (!baseUrl || !anonKey) {
    throw new Error(
      'Missing VITE_INSFORGE_URL or VITE_INSFORGE_ANON_KEY in server environment.'
    )
  }

  return { baseUrl, anonKey }
}

/** @param {Request} [request] */
export function getAppUrl(request) {
  const configured = process.env.VITE_APP_URL
  if (configured) return configured.replace(/\/$/, '')

  if (request) {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
    if (host) {
      const proto = request.headers.get('x-forwarded-proto') ?? 'https'
      return `${proto}://${host}`
    }
  }

  const vercelUrl = process.env.VERCEL_URL
  if (vercelUrl) return `https://${vercelUrl}`

  return 'http://localhost:5173'
}
