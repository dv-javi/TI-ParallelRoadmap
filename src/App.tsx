import { lazy, Suspense } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { AuthGuard, useAuth } from '@/lib/auth'
import { insforge } from '@/lib/insforge'
import { useFirstRunSeeder } from '@/lib/first-run-seeder'
import { AppShell } from '@/components/layout/AppShell'
import { PageLoader } from '@/components/shared/PageLoader'
import { NotFound } from '@/pages/NotFound'
import { useLocale } from '@/lib/locale'

const Login          = lazy(() => import('@/pages/Login').then((m) => ({ default: m.Login })))
const AuthCallback   = lazy(() => import('@/pages/AuthCallback').then((m) => ({ default: m.AuthCallback })))
const Dashboard      = lazy(() => import('@/pages/Dashboard').then((m) => ({ default: m.Dashboard })))
const LearningTracker = lazy(() => import('@/pages/LearningTracker').then((m) => ({ default: m.LearningTracker })))
const LearningPaths = lazy(() => import('@/pages/LearningPaths').then((m) => ({ default: m.LearningPaths })))
const TopicDetail    = lazy(() => import('@/pages/TopicDetail').then((m) => ({ default: m.TopicDetail })))
const Labs           = lazy(() => import('@/pages/Labs').then((m) => ({ default: m.Labs })))
const Projects       = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })))
const Certifications = lazy(() => import('@/pages/Certifications').then((m) => ({ default: m.Certifications })))
const Planner        = lazy(() => import('@/pages/Planner').then((m) => ({ default: m.Planner })))
const Resources      = lazy(() => import('@/pages/Resources').then((m) => ({ default: m.Resources })))
const Notes          = lazy(() => import('@/pages/Notes').then((m) => ({ default: m.Notes })))
const Settings       = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.Settings })))
const Profile        = lazy(() => import('@/pages/Profile').then((m) => ({ default: m.Profile })))
const Leaderboard    = lazy(() => import('@/pages/Leaderboard').then((m) => ({ default: m.Leaderboard })))
const Onboarding     = lazy(() => import('@/pages/Onboarding').then((m) => ({ default: m.Onboarding })))

function RouteFallback() {
  return <PageLoader label="Loading page…" />
}

/** Authenticated shell — seeds InsForge on first login then renders the app. */
function AuthenticatedApp() {
  const { isReady, error, retry } = useFirstRunSeeder()
  const { t } = useLocale()
  if (!isReady) {
    if (error) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-6 text-center">
          <p role="alert" className="max-w-md text-sm text-danger">{t('We could not prepare your learning data. Check your connection and try again.')}</p>
          <button type="button" onClick={retry} className="rounded-full border border-border px-4 py-2 text-sm text-text-primary transition hover:border-accent hover:text-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">{t('Retry')}</button>
        </main>
      )
    }
    return <PageLoader label={t('Preparing your learning space…')} />
  }
  return <PlacementGate />
}

function PlacementGate() {
  const { user } = useAuth()
  const { t } = useLocale()
  const location = useLocation()
  const { data: attempt, isLoading, isError } = useQuery({
    queryKey: ['placement-assessment', user?.id],
    enabled: !!user && location.pathname === '/onboarding',
    queryFn: async () => {
      const { data, error } = await insforge.database.from('placement_assessments').select('id')
        .eq('user_id', user!.id).limit(1)
      if (error) throw new Error(error.message)
      return data?.[0] ?? null
    },
  })
  const retaking = new URLSearchParams(location.search).get('retake') === '1'

  if (location.pathname === '/onboarding' && isLoading) return <PageLoader label="Preparando tu ruta…" />
  if (location.pathname === '/onboarding' && isError) return <main className="p-8 text-sm text-danger" role="alert">{t('No pudimos comprobar tu evaluación inicial. Actualiza la página para intentarlo de nuevo.')}</main>
  if (attempt && location.pathname === '/onboarding' && !retaking) return <Navigate to="/" replace />

  return (
    <AppShell>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/"                         element={<Dashboard />} />
          <Route path="/learning-tracker"         element={<LearningTracker />} />
          <Route path="/learning-paths"           element={<LearningPaths />} />
          <Route path="/learning-tracker/:topicId" element={<TopicDetail />} />
          <Route path="/labs"                     element={<Labs />} />
          <Route path="/projects"                 element={<Projects />} />
          <Route path="/certifications"           element={<Certifications />} />
          <Route path="/planner"                  element={<Planner />} />
          <Route path="/resources"               element={<Resources />} />
          <Route path="/notes"                    element={<Notes />} />
          <Route path="/settings"                element={<Settings />} />
          <Route path="/profile"                  element={<Profile />} />
          <Route path="/leaderboard"              element={<Leaderboard />} />
          <Route path="/onboarding"               element={<Onboarding />} />
          <Route path="*"                         element={<NotFound />} />
        </Routes>
      </Suspense>
    </AppShell>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login"         element={<Login />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route
          path="/*"
          element={
            <AuthGuard>
              <AuthenticatedApp />
            </AuthGuard>
          }
        />
      </Routes>
    </Suspense>
  )
}
