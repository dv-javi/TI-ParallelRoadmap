import { createAuthActions } from '@insforge/sdk/ssr'
import { getAppUrl, getAuthEnv } from '../../_lib/env.js'
import { createRequestCookies, createResponseCookies, setPkceVerifierCookie } from '../../_lib/cookies.js'

const BUILTIN_PROVIDERS = new Set(['google', 'github', 'apple', 'microsoft', 'discord', 'linkedin'])

async function handler(request) {
  if (request.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const url = new URL(request.url)
  const segments = url.pathname.split('/').filter(Boolean)
  const provider = segments[segments.length - 1]?.toLowerCase()

  if (!provider || !BUILTIN_PROVIDERS.has(provider)) {
    return Response.redirect(`${getAppUrl(request)}/login?error=invalid_provider`, 302)
  }

  const appUrl = getAppUrl(request)
  const headers = new Headers()
  const requestCookies = createRequestCookies(request)
  const responseCookies = createResponseCookies(headers)

  const auth = createAuthActions({
    ...getAuthEnv(),
    requestCookies,
    responseCookies,
  })

  const additionalParams = provider === 'google' ? { prompt: 'select_account' } : undefined

  const { data, error } = await auth.signInWithOAuth(provider, {
    redirectTo: `${appUrl}/api/auth/callback`,
    skipBrowserRedirect: true,
    ...(additionalParams ? { additionalParams } : {}),
  })

  if (error || !data.url || !data.codeVerifier) {
    const reason = error?.error ?? 'oauth_init_failed'
    return Response.redirect(`${appUrl}/login?error=${encodeURIComponent(reason)}`, 302)
  }

  setPkceVerifierCookie(headers, data.codeVerifier)
  headers.set('Location', data.url)
  return new Response(null, { status: 302, headers })
}

// Web Request\/Response handler (a plain default function gets the legacy Node req\/res).
export default { fetch: handler }
