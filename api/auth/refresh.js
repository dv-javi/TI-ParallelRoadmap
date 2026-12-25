import { serverClient } from '../_lib/supabase.js'

async function handler(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  const headers = new Headers()
  const { auth } = serverClient(request, headers)
  const { data: { user }, error } = await auth.getUser()
  if (error || !user) return Response.json({}, { status: error?.status >= 500 ? 503 : 401, headers })
  const { data: { session } } = await auth.getSession()
  if (!session) return Response.json({}, { status: 401, headers })
  return Response.json({ user, accessToken: session.access_token, expiresAt: session.expires_at }, { headers })
}

export default { fetch: handler }
