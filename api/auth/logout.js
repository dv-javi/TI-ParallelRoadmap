import { serverClient } from '../_lib/supabase.js'

async function handler(request) {
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  const headers = new Headers()
  const { error } = await serverClient(request, headers).auth.signOut({ scope: 'local' })
  return Response.json({ ok: !error }, { status: error ? 400 : 200, headers })
}

export default { fetch: handler }
