/**
 * Auth context for the IT Career Roadmap.
 *
 * Production auth uses InsForge SSR cookie helpers via Vercel API routes:
 *   - GET  /api/auth/oauth/:provider  — start OAuth (sets first-party cookies)
 *   - GET  /api/auth/callback         — exchange code, set session cookies
 *   - POST /api/auth/refresh          — restore session on cold load
 *   - POST /api/auth/logout           — clear session cookies
 *
 * Development uses the browser SDK directly against InsForge.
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
import { insforge, devAuth, getAppOrigin, useServerAuthRoutes } from '@/lib/insforge'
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

interface SessionRestoreResult {
  user: AuthUser | null
  error: unknown
}

async function restoreSessionFromServer(): Promise<SessionRestoreResult> {
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    credentials: 'include',
    headers: { Accept: 'application/json' },
  })

  if (response.status === 401) {
    return { user: null, error: null }
  }

  if (!response.ok) {
    return { user: null, error: new Error(`Session refresh failed (${response.status})`) }
  }

  const body = (await response.json()) as {
    accessToken?: string
    user?: AuthUser | null
  }

  if (body.accessToken && body.user) {
    insforge.setAccessToken(body.accessToken)
    return { user: body.user, error: null }
  }

  return { user: null, error: null }
}

async function restoreSession(): Promise<SessionRestoreResult> {
  if (useServerAuthRoutes) {
    return restoreSessionFromServer()
  }

  const { data, error } = await insforge.auth.getCurrentUser()
  return { user: (data?.user as AuthUser | null) ?? null, error }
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
    const { user, error } = await restoreSession()

    if (generation !== hydrateGeneration.current) return

    if (error || !user) {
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

      const providers = data?.oAuthProviders ?? []
      setState((prev) => ({ ...prev, oauthProviders: providers }))

      await refreshUser()
    }

    void bootstrap()

    return () => {
      cancelled = true
      hydrateGeneration.current += 1
    }
  }, [refreshUser])

  const redirectUrl = `${getAppOrigin()}/auth/callback`

  const startOAuth = useCallback(async (provider: 'google' | 'apple') => {
    if (useServerAuthRoutes) {
      window.location.assign(`/api/auth/oauth/${provider}`)
      return
    }

    const options =
      provider === 'google'
        ? { redirectTo: redirectUrl, additionalParams: { prompt: 'select_account' } }
        : { redirectTo: redirectUrl }

    const { error } = await devAuth.signInWithOAuth(provider, options)
    if (error) throw error
  }, [redirectUrl])

  const signInWithGoogle = useCallback(async () => {
    await startOAuth('google')
  }, [startOAuth])

  const signInWithApple = useCallback(async () => {
    if (!state.oauthProviders.includes('apple')) {
      throw new Error(
        'Apple Sign In is not enabled for this project. Configure it in the InsForge dashboard.'
      )
    }
    await startOAuth('apple')
  }, [startOAuth, state.oauthProviders])

  const signOut = useCallback(async () => {
    if (useServerAuthRoutes) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      })
    } else {
      await devAuth.signOut()
    }

    insforge.setAccessToken(null)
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
