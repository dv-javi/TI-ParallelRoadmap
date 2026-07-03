import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { FaGoogle, FaApple } from 'react-icons/fa'
import { useAuth, GuestGuard } from '@/lib/auth'
import { ROADMAP_META } from '@/data/roadmap-meta'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function Login() {
  const { signInWithGoogle, signInWithApple, isLoading } = useAuth()
  useDocumentTitle('Sign in')

  return (
    <GuestGuard>
      <div className="flex min-h-screen items-center justify-center bg-ink px-4">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-sm"
        >
          {/* Brand */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-raised">
              <Terminal size={26} className="text-accent-strong" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-text-primary">
              {ROADMAP_META.title}
            </h1>
            <p className="mt-2 text-sm text-text-muted">{ROADMAP_META.subtitle}</p>
          </div>

          {/* Auth card */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
            <h2 className="mb-1 font-display text-base font-semibold text-text-primary">
              Sign in to your roadmap
            </h2>
            <p className="mb-6 text-xs text-text-muted">
              Your progress syncs across every device automatically.
            </p>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={isLoading}
                aria-busy={isLoading}
                className="flex h-11 items-center justify-center gap-3 rounded-xl border border-border bg-surface-raised text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-surface-hover disabled:opacity-50 active:scale-[0.98]"
              >
                <FaGoogle size={16} className="text-[#4285F4]" />
                Continue with Google
              </button>

              <button
                type="button"
                onClick={signInWithApple}
                disabled={isLoading}
                aria-busy={isLoading}
                className="flex h-11 items-center justify-center gap-3 rounded-xl border border-border bg-surface-raised text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-surface-hover disabled:opacity-50 active:scale-[0.98]"
              >
                <FaApple size={18} className="text-text-primary" />
                Continue with Apple
              </button>
            </div>

            <p className="mt-5 text-center text-[11px] leading-relaxed text-text-muted">
              By signing in you agree that your progress is stored in InsForge's PostgreSQL
              database and protected by row-level security.
            </p>
          </div>

          {/* Feature bullets */}
          <div className="mt-6 grid grid-cols-2 gap-2">
            {[
              { emoji: '🔄', label: 'Cross-device sync' },
              { emoji: '🔒', label: 'Row-level security' },
              { emoji: '📊', label: 'Real-time stats' },
              { emoji: '🎯', label: '62 topics tracked' },
            ].map(({ emoji, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-text-muted"
              >
                <span>{emoji}</span>
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </GuestGuard>
  )
}
