import { getAppUrl } from '../../_lib/env.js'
import { serverClient } from '../../_lib/supabase.js'

const providers = new Set(['google', 'apple', 'discord'])

async function handler(request) {
  if (request.method !== 'GET') return new Response(null, { status: 405 })
  const appUrl = getAppUrl(request)
  const provider = new URL(request.url).pathname.split('/').pop()
  if (!providers.has(provider)) return Response.redirect(appUrl + '/login?error=invalid_provider', 302)
  const headers = new Headers()
  const { data, error } = await serverClient(request, headers).auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: appUrl + '/api/auth/callback',
      skipBrowserRedirect: true,
      queryParams: provider === 'google' ? { prompt: 'select_account' } : undefined,
    },
  })
  headers.set('Location', error || !data.url ? appUrl + '/login?error=oauth_init_failed' : data.url)
  return new Response(null, { status: 302, headers })
}

export default { fetch: handler }
