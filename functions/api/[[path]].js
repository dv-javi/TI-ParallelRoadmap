import lessonAssessment from '../../api/lesson-assessment.js'
import callback from '../../api/auth/callback.js'
import logout from '../../api/auth/logout.js'
import oauth from '../../api/auth/oauth/[provider].js'
import refresh from '../../api/auth/refresh.js'

const routes = {
  '/api/lesson-assessment': lessonAssessment,
  '/api/auth/callback': callback,
  '/api/auth/logout': logout,
  '/api/auth/refresh': refresh,
}

export function onRequest({ request }) {
  const { pathname } = new URL(request.url)
  const route = /^\/api\/auth\/oauth\/[^/]+$/.test(pathname) ? oauth : routes[pathname]
  return route ? route.fetch(request) : Response.json({ error: 'Not found.' }, { status: 404 })
}
