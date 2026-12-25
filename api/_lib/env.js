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
