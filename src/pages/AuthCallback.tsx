/**
 * /auth/callback
 *
 * InsForge PKCE OAuth flow:
 *   1. User clicks "Sign in with Google/Apple" → browser goes to provider
 *   2. Provider redirects to InsForge backend
 *   3. InsForge backend redirects here with `?insforge_code=…`
 *   4. The InsForge SDK detects insforge_code on initialization and exchanges
 *      it for session tokens automatically (detectOAuthCallback: true, the default)
 *   5. We call refreshUser() to pick up the new session and then navigate home
 */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { Terminal } from 'lucide-react'

export function AuthCallback() {
  const { refreshUser } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function completeSignIn() {
      try {
        await refreshUser()
        if (!cancelled) navigate('/', { replace: true })
      } catch {
        if (!cancelled) {
          setError('Sign-in could not be completed. Please try again.')
          navigate('/login?error=exchange_failed', { replace: true })
        }
      }
    }

    void completeSignIn()

    return () => {
      cancelled = true
    }
  }, [refreshUser, navigate])

  if (error) return null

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
