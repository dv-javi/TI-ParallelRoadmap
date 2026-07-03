/**
 * Legacy OAuth callback route for local development.
 *
 * Production OAuth completes on `/api/auth/callback` (server route) which sets
 * first-party session cookies before redirecting to `/`.
 */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { useServerAuthRoutes } from '@/lib/insforge'
import { Terminal } from 'lucide-react'

export function AuthCallback() {
  const { refreshUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (useServerAuthRoutes) {
      navigate('/', { replace: true })
      return
    }

    let cancelled = false

    refreshUser().then(() => {
      if (!cancelled) navigate('/', { replace: true })
    })

    return () => {
      cancelled = true
    }
  }, [refreshUser, navigate])

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft">
          <Terminal size={22} className="text-accent-strong" />
        </div>
        <p className="text-sm text-text-muted">Signing you in…</p>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
