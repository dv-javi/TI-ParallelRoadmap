/**
 * /auth/callback
 *
 * InsForge PKCE OAuth flow:
 *   1. User clicks "Sign in with Google" → browser goes to Google
 *   2. Google redirects to InsForge backend
 *   3. InsForge backend redirects here with `?insforge_code=…`
 *   4. The InsForge SDK detects insforge_code on initialization and exchanges
 *      it for session tokens automatically (detectOAuthCallback: true, the default)
 *   5. We call refreshUser() to pick up the new session and then navigate home
 */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { Terminal } from 'lucide-react'

export function AuthCallback() {
  const { refreshUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    // The SDK has already exchanged the code for tokens via the httpOnly cookie.
    // refreshUser() will pick up the new session and update auth context.
    refreshUser().then(() => {
      navigate('/', { replace: true })
    })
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
