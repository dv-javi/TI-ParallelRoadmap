import { createRefreshAuthRouter } from '@insforge/sdk/ssr'
import { getAuthEnv } from '../_lib/env.js'

async function handler(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const { POST } = createRefreshAuthRouter(getAuthEnv())
  return POST(request)
}

// Web Request\/Response handler (a plain default function gets the legacy Node req\/res).
export default { fetch: handler }
