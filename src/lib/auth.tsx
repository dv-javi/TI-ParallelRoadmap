/**
 * Auth context for the IT Career Roadmap.
 *
 * Uses InsForge browser SDK auth per official documentation:
 *   - insforge.auth.signInWithOAuth('google' | 'apple', { redirectTo })
 *   - insforge.auth.getCurrentUser()  — rehydrates via httpOnly refresh cookie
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
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { insforge, getOAuthRedirectUrl } from '@/lib/insforge'
import { PageLoader } from '@/components/shared/PageLoader'
import type { UserSchema } from '@insforge/sdk'

type AuthUser = UserSchema

interface AuthState {
  user: AuthUser | null
  isLoading: boolean
  isAuthenticated: boolean
  oauthProviders: string[]
}

interface AuthContextValue extends AuthState {
  signInWithGoogle: () => Promise<void>
  signInWithApple: () => Promise<void>
  signOut: () => Promise<void>
  refreshUser: () => Promise<void>
  isProviderEnabled: (provider: string) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

/** Transient failures should not immediately clear a valid session. */
function isAuthFailure(error: { statusCode?: number } | null): boolean {
  if (!error) return false
  return error.statusCode === 401 || error.statusCode === 403
}

async function fetchCurrentUser(): Promise<{
  user: AuthUser | null
  error: { statusCode?: number } | null
}> {
  const { data, error } = await insforge.auth.getCurrentUser()
  return {
    user: (data?.user as AuthUser | null) ?? null,
    error: error ? { statusCode: error.statusCode } : null,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    oauthProviders: [],
  })

  const hydrateGeneration = useRef(0)

  const refreshUser = useCallback(async () => {
    const generation = ++hydrateGeneration.current

    let { user, error } = await fetchCurrentUser()

    // One immediate retry covers cold-load races (OAuth callback, mobile refresh).
    if (!user && !isAuthFailure(error)) {
      ;({ user, error } = await fetchCurrentUser())
    }

    if (generation !== hydrateGeneration.current) return

    if (isAuthFailure(error) || !user) {
      setState((prev) => ({
        ...prev,
        user: null,
        isLoading: false,
        isAuthenticated: false,
      }))
      return
    }

    setState((prev) => ({
      ...prev,
      user,
      isLoading: false,
      isAuthenticated: true,
    }))

    await insforge.database.rpc('upsert_user_profile', {
      p_user_id: user.id,
      p_name: user.profile?.name ?? null,
      p_avatar_url: user.profile?.avatar_url ?? null,
    })
  }, [])

  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      const { data } = await insforge.auth.getPublicAuthConfig()
      if (cancelled) return

      setState((prev) => ({
        ...prev,
        oauthProviders: data?.oAuthProviders ?? [],
      }))

      await refreshUser()
    }

    void bootstrap()

    return () => {
      cancelled = true
      hydrateGeneration.current += 1
    }
  }, [refreshUser])

  const redirectUrl = getOAuthRedirectUrl()

  const signInWithGoogle = useCallback(async () => {
    const { error } = await insforge.auth.signInWithOAuth('google', {
      redirectTo: redirectUrl,
      additionalParams: { prompt: 'select_account' },
    })
    if (error) throw error
  }, [redirectUrl])

  const signInWithApple = useCallback(async () => {
    if (!state.oauthProviders.includes('apple')) {
      throw new Error(
        'Apple Sign In is not enabled for this project. Configure it in the InsForge dashboard.'
      )
    }
    const { error } = await insforge.auth.signInWithOAuth('apple', {
      redirectTo: redirectUrl,
    })
    if (error) throw error
  }, [redirectUrl, state.oauthProviders])

  const signOut = useCallback(async () => {
    await insforge.auth.signOut()
    setState((prev) => ({
      ...prev,
      user: null,
      isLoading: false,
      isAuthenticated: false,
    }))
  }, [])

  const isProviderEnabled = useCallback(
    (provider: string) => state.oauthProviders.includes(provider),
    [state.oauthProviders]
  )

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signInWithGoogle,
        signInWithApple,
        signOut,
        refreshUser,
        isProviderEnabled,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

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
