import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { Terminal } from 'lucide-react'
import { useLocale } from '@/lib/locale'

export function AuthCallback() {
  const { t } = useLocale()
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading) navigate(isAuthenticated ? '/' : '/login?error=exchange_failed', { replace: true })
  }, [isLoading, isAuthenticated, navigate])

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft">
          <Terminal size={22} className="text-accent-strong" />
        </div>
        <p className="text-sm text-text-muted">{t("Signing you in…")}</p>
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
