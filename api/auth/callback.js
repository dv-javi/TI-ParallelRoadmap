import { createAuthActions } from '@insforge/sdk/ssr'
import { getAppUrl, getAuthEnv } from '../_lib/env.js'
import {
  clearPkceVerifierCookie,
  createRequestCookies,
  createResponseCookies,
  PKCE_VERIFIER_COOKIE,
} from '../_lib/cookies.js'

async function handler(request) {
  if (request.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const appUrl = getAppUrl(request)
  const url = new URL(request.url)
  const code = url.searchParams.get('insforge_code')
  const oauthError = url.searchParams.get('error')

  if (oauthError || !code) {
    const reason = oauthError ?? 'missing_code'
    return Response.redirect(`${appUrl}/login?error=${encodeURIComponent(reason)}`, 302)
  }

  const requestCookies = createRequestCookies(request)
  const codeVerifier = requestCookies.get(PKCE_VERIFIER_COOKIE)
  if (!codeVerifier) {
    return Response.redirect(`${appUrl}/login?error=missing_verifier`, 302)
  }

  const headers = new Headers()
  const responseCookies = createResponseCookies(headers)

  const auth = createAuthActions({
    ...getAuthEnv(),
    requestCookies,
    responseCookies,
  })

  const { data, error } = await auth.exchangeOAuthCode(code, codeVerifier)
  clearPkceVerifierCookie(headers)

  if (error || !data?.user) {
    const reason = error?.error ?? 'exchange_failed'
    return Response.redirect(`${appUrl}/login?error=${encodeURIComponent(reason)}`, 302)
  }

  headers.set('Location', `${appUrl}/`)
  return new Response(null, { status: 302, headers })
}

// Web Request\/Response handler (a plain default function gets the legacy Node req\/res).
export default { fetch: handler }
