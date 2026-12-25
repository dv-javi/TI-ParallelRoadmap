import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import type { User } from '@supabase/supabase-js'
import { supabase, getServerSession, signOutServer } from '@/lib/supabase'
import { PageLoader } from '@/components/shared/PageLoader'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  authError: string | null
  signInWithGoogle: () => Promise<void>
  signInWithDiscord: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function startOAuth(provider: 'google' | 'discord') {
  if (import.meta.env.PROD) {
    window.location.assign('/api/auth/oauth/' + provider)
    return
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: window.location.origin + '/auth/callback',
      queryParams: provider === 'google' ? { prompt: 'select_account' } : undefined,
    },
  })
  if (error) throw error
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    if (import.meta.env.DEV) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      })
      return () => data.subscription.unsubscribe()
    }
    let active = true
    getServerSession()
      .then(session => { if (active) setUser(session?.user ?? null) })
      .catch(() => { if (active) setAuthError('Could not restore your session.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  async function signOut() {
    if (import.meta.env.PROD) await signOutServer()
    else {
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) throw error
    }
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user, isLoading, isAuthenticated: !!user, authError, signOut,
      signInWithGoogle: () => startOAuth('google'),
      signInWithDiscord: () => startOAuth('discord'),
    }}>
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
