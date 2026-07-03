import { createRefreshAuthRouter } from '@insforge/sdk/ssr'
import { getAuthEnv } from '../_lib/env'

const { POST } = createRefreshAuthRouter(getAuthEnv())

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }
  return POST(request)
}
