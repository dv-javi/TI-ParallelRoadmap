import { getAppUrl } from '../_lib/env.js'
import { serverClient } from '../_lib/supabase.js'

async function handler(request) {
  if (request.method !== 'GET') return new Response(null, { status: 405 })
  const appUrl = getAppUrl(request)
  const code = new URL(request.url).searchParams.get('code')
  if (!code) return Response.redirect(appUrl + '/login?error=missing_code', 302)
  const headers = new Headers()
  const { error } = await serverClient(request, headers).auth.exchangeCodeForSession(code)
  headers.set('Location', appUrl + (error ? '/login?error=exchange_failed' : '/'))
  return new Response(null, { status: 302, headers })
}

export default { fetch: handler }
