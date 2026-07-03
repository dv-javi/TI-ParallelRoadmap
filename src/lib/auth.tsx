/**
 * Auth context for the IT Career Roadmap.
 *
 * Uses InsForge auth per the official SDK:
 *   - insforge.auth.signInWithOAuth('google' | 'apple', { redirectTo })
 *   - insforge.auth.getCurrentUser()
 *   - insforge.auth.signOut()
 *
 * Wrap the app root in <AuthProvider />.
 * Gate routes with <AuthGuard />.
 * Read state anywhere with useAuth().
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { insforge } from '@/lib/insforge'
import { PageLoader } from '@/components/shared/PageLoader'
import type { UserSchema } from '@insforge/sdk'

// ─── Types ────────────────────────────────────────────────────────────────────

// Use UserSchema directly with a type assertion at usage sites
type AuthUser = UserSchema

interface AuthState {
  user: AuthUser | null
  isLoading: boolean
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  signInWithGoogle: () => Promise<void>
  signInWithApple: () => Promise<void>
  signOut: () => Promise<void>
  refreshUser: () => Promise<void>
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  /** Fetch the current user from InsForge and update state. */
  const refreshUser = useCallback(async () => {
    const { data, error } = await insforge.auth.getCurrentUser()
    if (error || !data?.user) {
      setState({ user: null, isLoading: false, isAuthenticated: false })
      return
    }
    const user = data.user as AuthUser
    setState({ user, isLoading: false, isAuthenticated: true })

    // Ensure the user profile row exists in the database (idempotent upsert).
    await insforge.database.rpc('upsert_user_profile', {
      p_user_id:    user.id,
      p_name:       user.profile?.name ?? null,
      p_avatar_url: user.profile?.avatar_url ?? null,
    })
  }, [])

  // On mount: restore session from the httpOnly refresh cookie.
  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const redirectUrl = `${import.meta.env.VITE_APP_URL ?? window.location.origin}/auth/callback`

  const signInWithGoogle = useCallback(async () => {
    await insforge.auth.signInWithOAuth('google', {
      redirectTo: redirectUrl,
      additionalParams: { prompt: 'select_account' },
    })
    // Browser redirects to Google — execution stops here.
  }, [redirectUrl])

  const signInWithApple = useCallback(async () => {
    await insforge.auth.signInWithOAuth('apple', {
      redirectTo: redirectUrl,
    })
    // Browser redirects to Apple — execution stops here.
  }, [redirectUrl])

  const signOut = useCallback(async () => {
    await insforge.auth.signOut()
    setState({ user: null, isLoading: false, isAuthenticated: false })
  }, [])

  return (
    <AuthContext.Provider
      value={{ ...state, signInWithGoogle, signInWithApple, signOut, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

// ─── Route guard ──────────────────────────────────────────────────────────────

/**
 * Wrap any route tree in <AuthGuard> to redirect unauthenticated users to /login.
 * While the session is still loading it renders nothing (avoids flash of login page).
 */
export function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login', { state: { from: location }, replace: true })
    }
  }, [isLoading, isAuthenticated, navigate, location])

  if (isLoading) return <PageLoader label="Checking session…" />
  if (!isAuthenticated) return null
  return <>{children}</>
}

/**
 * Redirect already-authenticated users away from the login page.
 */
export function GuestGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isLoading, isAuthenticated, navigate])

  if (isLoading) return <PageLoader label="Checking session…" />
  if (isAuthenticated) return null
  return <>{children}</>
}
