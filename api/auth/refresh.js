import { createRefreshAuthRouter } from '@insforge/sdk/ssr'
import { getAuthEnv } from '../_lib/env.js'

export default async function handler(request) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const { POST } = createRefreshAuthRouter(getAuthEnv())
  return POST(request)
}
