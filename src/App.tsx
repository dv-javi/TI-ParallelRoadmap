import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthGuard } from '@/lib/auth'
import { useFirstRunSeeder } from '@/lib/first-run-seeder'
import { AppShell } from '@/components/layout/AppShell'
import { PageLoader } from '@/components/shared/PageLoader'
import { NotFound } from '@/pages/NotFound'

const Login          = lazy(() => import('@/pages/Login').then((m) => ({ default: m.Login })))
const AuthCallback   = lazy(() => import('@/pages/AuthCallback').then((m) => ({ default: m.AuthCallback })))
const Dashboard      = lazy(() => import('@/pages/Dashboard').then((m) => ({ default: m.Dashboard })))
const LearningTracker = lazy(() => import('@/pages/LearningTracker').then((m) => ({ default: m.LearningTracker })))
const TopicDetail    = lazy(() => import('@/pages/TopicDetail').then((m) => ({ default: m.TopicDetail })))
const Labs           = lazy(() => import('@/pages/Labs').then((m) => ({ default: m.Labs })))
const Projects       = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })))
const Certifications = lazy(() => import('@/pages/Certifications').then((m) => ({ default: m.Certifications })))
const Planner        = lazy(() => import('@/pages/Planner').then((m) => ({ default: m.Planner })))
const JobTracker     = lazy(() => import('@/pages/JobTracker').then((m) => ({ default: m.JobTracker })))
const Resources      = lazy(() => import('@/pages/Resources').then((m) => ({ default: m.Resources })))
const Notes          = lazy(() => import('@/pages/Notes').then((m) => ({ default: m.Notes })))
const Settings       = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.Settings })))
const Profile        = lazy(() => import('@/pages/Profile').then((m) => ({ default: m.Profile })))

function RouteFallback() {
  return <PageLoader label="Loading page…" />
}

/** Authenticated shell — seeds InsForge on first login then renders the app. */
function AuthenticatedApp() {
  useFirstRunSeeder()
  return (
    <AppShell>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/"                         element={<Dashboard />} />
          <Route path="/learning-tracker"         element={<LearningTracker />} />
          <Route path="/learning-tracker/:topicId" element={<TopicDetail />} />
          <Route path="/labs"                     element={<Labs />} />
          <Route path="/projects"                 element={<Projects />} />
          <Route path="/certifications"           element={<Certifications />} />
          <Route path="/planner"                  element={<Planner />} />
          <Route path="/job-tracker"              element={<JobTracker />} />
          <Route path="/resources"               element={<Resources />} />
          <Route path="/notes"                    element={<Notes />} />
          <Route path="/settings"                element={<Settings />} />
          <Route path="/profile"                  element={<Profile />} />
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
