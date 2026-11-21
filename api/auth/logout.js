import { createAuthActions } from '@insforge/sdk/ssr'
import { getAuthEnv } from '../_lib/env.js'
import { createRequestCookies, createResponseCookies } from '../_lib/cookies.js'

async function handler(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const headers = new Headers({ 'Content-Type': 'application/json' })
  const requestCookies = createRequestCookies(request)
  const responseCookies = createResponseCookies(headers)

  const auth = createAuthActions({
    ...getAuthEnv(),
    requestCookies,
    responseCookies,
  })

  const { error } = await auth.signOut()
  if (error) {
    return Response.json(
      { error: error.error, message: error.message },
      { status: error.statusCode ?? 500, headers }
    )
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers })
}

// Web Request\/Response handler (a plain default function gets the legacy Node req\/res).
export default { fetch: handler }
