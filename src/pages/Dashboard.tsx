import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, BookOpenCheck, Clock3, FlaskConical, NotebookPen, Timer, Zap } from 'lucide-react'
import { useUserStats, useTopics, usePomodoroSessions, useUserProfile } from '@/lib/data-hooks'
import { useAuth } from '@/lib/auth'
import { insforge } from '@/lib/insforge'
import { CURRICULUM_MODULES, CURRICULUM_PATHS, PROFICIENCY_LEVELS, getModuleProgress, getPathProgress, nextPathTopic, recommendPath } from '@/data/curriculum'
import type { Topic } from '@/types'
import { Progress } from '@/components/ui/progress'
import { LearningProgressChart } from '@/components/dashboard/charts'
import { hoursPerWeek, learningProgressOverTime } from '@/lib/stats'
import { filterLearningActivity, type ActivityRange } from '@/lib/activity-range'
import { useLocale } from '@/lib/locale'

export function Dashboard() {
  const { t } = useLocale()
  const [activityRange, setActivityRange] = useState<ActivityRange>('week')
  const { user } = useAuth()
  const { data: userProfile } = useUserProfile()
  const { data: stats, isLoading } = useUserStats()
  const { data: topics = [] } = useTopics()
  const { data: sessions = [] } = usePomodoroSessions()
  const welcomeKey = `it-roadmap-assessment-welcome:${user?.id}`
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    try { return localStorage.getItem(welcomeKey) !== 'seen' } catch { return true }
  })
  const { data: placement, isSuccess: placementLoaded } = useQuery({
    queryKey: ['placement-summary', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await insforge.database.from('placement_assessments')
        .select('recommended_level, goal, domain_scores, created_at').eq('user_id', user!.id)
        .order('created_at', { ascending: false }).limit(1)
      if (error) throw new Error(error.message)
      return data?.[0] ?? null
    },
  })
  useEffect(() => {
    if (user && placementLoaded && !placement && welcomeOpen) {
      // Remember the invitation per account; assessment results remain in the existing data provider.
      try { localStorage.setItem(welcomeKey, 'seen') } catch { /* Storage may be unavailable in private browsing. */ }
    }
  }, [user, placementLoaded, placement, welcomeOpen, welcomeKey])
  const showWelcome = placementLoaded && !placement && welcomeOpen
  const domainScores = placement?.domain_scores as Record<string, { correct: number; total: number; percent: number }> | undefined
  const recommendedPathId = placement ? recommendPath(placement.goal, domainScores) : 'cybersecurity'
  const recommendedPath = CURRICULUM_PATHS.find((path) => path.id === recommendedPathId) ?? CURRICULUM_PATHS[1]
  const recommendedLevel = PROFICIENCY_LEVELS.find((item) => item.level === placement?.recommended_level)
  const pathProgress = getPathProgress(recommendedPath.id, topics)
  const nextLessonId = nextPathTopic(recommendedPath.id, topics)
  const nextLesson = topics.find((topic) => topic.id === nextLessonId)
  const assessmentCorrect = domainScores ? Object.values(domainScores).reduce((sum, score) => sum + score.correct, 0) : 0
  const assessmentTotal = domainScores ? Object.values(domainScores).reduce((sum, score) => sum + score.total, 0) : 0
  const topicsTyped = topics as Topic[]
  const completedTopics = [...topicsTyped].filter((topic) => topic.completedAt).sort((a, b) => (a.completedAt! > b.completedAt! ? -1 : 1))
  const sessionsMapped = sessions.map((session) => ({ id: session.id, date: session.date, durationMinutes: session.duration_minutes, topicId: session.topic_id }))
  const hoursWeekData = hoursPerWeek(topicsTyped, sessionsMapped)
  const progressData = learningProgressOverTime(topicsTyped)
  const visibleProgressData = filterLearningActivity(progressData, activityRange)
  const phases = recommendedPath.phaseGroups.map((phase) => ({
    ...phase,
    modules: phase.moduleIds.map((id) => CURRICULUM_MODULES.find((module) => module.id === id)).filter((module) => module !== undefined),
  }))
  const displayName = userProfile?.display_name ?? (user?.profile?.name as string | undefined) ?? 'learner'
  const greeting = t(new Date().getHours() < 12 ? 'Buenos días' : new Date().getHours() < 18 ? 'Buenas tardes' : 'Buenas noches')

  if (isLoading) return <div className="flex min-h-[60vh] items-center justify-center text-sm text-text-muted">{t('Preparando tu ruta…')}</div>

  return (
    <div className="overview-studio mx-auto max-w-6xl space-y-10 text-white">
      <div data-tour="overview-page" className="space-y-6"><header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div><p className="mb-2 text-xs uppercase tracking-[.2em] text-neutral-500">{t('Tu espacio de aprendizaje')}</p><h1 className="text-3xl font-medium tracking-tight">{greeting}, {displayName.split(' ')[0]}.</h1><p className="mt-2 text-sm text-neutral-400">{t('Un paso claro para seguir avanzando.')}</p></div>
        <Link to="/learning-paths" className="studio-link">{t('Explorar rutas')} <ArrowRight size={16} /></Link>
      </header>
      {showWelcome && <section aria-labelledby="assessment-welcome" data-tour="lesson" className="studio-hero rounded-3xl border border-white/20 p-6 sm:p-8">
        <div className="relative z-10"><p className="mb-3 text-xs uppercase tracking-widest text-neutral-500">{t('Bienvenido · Tu punto de partida')}</p><h2 id="assessment-welcome" className="text-2xl font-medium">{t('Descubre por dónde empezar.')}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-neutral-400">{t('Evalúa tus conocimientos para recibir una ruta recomendada. Puedes hacerlo ahora o seguir explorando y volver cuando quieras.')}</p><div className="mt-6 flex flex-wrap items-center gap-4"><Link to="/onboarding?retake=1" onClick={() => setWelcomeOpen(false)} className="studio-primary">{t('Evaluar mi nivel')} <ArrowRight size={16} /></Link><button type="button" onClick={() => setWelcomeOpen(false)} className="rounded-full px-4 py-3 text-sm text-neutral-400 transition-colors hover:bg-white/5 hover:text-white">{t('Más tarde')}</button></div></div>
      </section>}
      <section data-tour="lesson" className="studio-hero flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-10 md:flex-row" aria-label={t('Siguiente lección')}>
        <div className="relative z-10 max-w-xl"><p className="mb-6 text-xs uppercase tracking-[.2em] text-neutral-400">{t('01 / Continúa aquí')}</p><h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{nextLesson?.title ?? t('Tu próximo camino empieza aquí')}</h2><p className="mt-4 text-sm leading-6 text-neutral-400">{nextLesson ? t(recommendedPath.title) : t('Explora otra ruta o repasa lo aprendido.')}</p><Link to={nextLesson ? `/learning-tracker/${nextLesson.id}` : '/learning-paths'} className="studio-primary mt-8">{nextLesson ? t('Abrir lección') : t('Explorar rutas')} <ArrowRight size={18} /></Link></div>
        <div className="relative z-10 flex shrink-0 flex-col justify-center md:w-56"><span className="text-6xl font-light tracking-tighter">{pathProgress.percent}<span className="text-2xl text-neutral-500">%</span></span><p className="mt-2 text-sm text-neutral-400">{t('de tu ruta completada')}</p><Progress value={pathProgress.percent} className="mt-5" /><p className="mt-3 text-xs text-neutral-500">{pathProgress.completed}/{pathProgress.total} {t('lecciones')} · {pathProgress.completedModules}/{pathProgress.totalModules} {t('módulos')}</p></div>
      </section>
      <section aria-label={t("Resumen")} className="flex flex-wrap gap-8 border-b border-white/10 pb-8">
        <Metric icon={BookOpenCheck} label="Lecciones completas" value={`${stats?.topics_completed ?? 0}/${stats?.topics_total ?? 0}`} />
        <Metric icon={Clock3} label="Estudio · últimas 8 semanas" value={`${hoursWeekData.reduce((sum, week) => sum + week.hours, 0)} h`} />
        <Metric icon={Zap} label="Racha actual" value={`${stats?.current_streak ?? 0} días`} />
        <Metric icon={FlaskConical} label="Labs completados" value={`${stats?.labs_completed ?? 0}/${stats?.labs_total ?? 0}`} />
      </section>
      <section><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-medium">{t('¿Qué quieres hacer hoy?')}</h2><span className="text-xs text-neutral-500">{t('02 / Ponlo en práctica')}</span></div><div className="flex flex-col flex-wrap gap-3 sm:flex-row">
        {placementLoaded && !placement && !showWelcome && <QuickAction to="/onboarding?retake=1" icon={BookOpenCheck} label={t('Descubrir mi nivel')} detail={t('Pendiente · obtén una recomendación cuando quieras.')} />}
        <QuickAction to="/labs" icon={FlaskConical} label={t('Practicar')} detail={t('Aplica lo aprendido en un laboratorio.')} />
        <QuickAction to="/planner" icon={Timer} label={t('Organizar mi sesión')} detail={t('Reserva tiempo para avanzar sin distracciones.')} />
        <QuickAction to="/notes" icon={NotebookPen} label={t('Guardar una idea')} detail={t('Ten tus apuntes y descubrimientos a mano.')} />
      </div></section>
      <div className="flex flex-col gap-10 lg:flex-row">
        </div>
      <section data-tour="progress" className="min-w-0 flex-1"><h2 className="mb-2 text-xl font-medium">{t('Tu ruta, paso a paso')}</h2><p className="mb-6 text-sm text-neutral-500">{t('Abre una fase para ver sus módulos. Puedes explorar cualquiera.')}</p>
          {phases.map((phase, index) => <details key={phase.title} className="studio-phase border-t border-white/10 py-4" open={index === 0 ? true : undefined}><summary className="flex cursor-pointer items-center gap-4 text-sm font-medium"><span className="font-mono text-xs text-neutral-500">0{index + 1}</span><span className="flex-1">{phase.title.replace(/^Fase \d+ · /, '')}</span><span className="text-neutral-500">+</span></summary><div className="mt-4 space-y-1">{phase.modules.map(module => { const progress = getModuleProgress(module, topicsTyped); const topicId = module.topicIds.find(id => topicsTyped.find(topic => topic.id === id)?.status !== 'completed') ?? module.topicIds[0]; return <Link key={module.id} to={`/learning-tracker/${topicId}`} className="group flex items-center gap-3 rounded-xl px-4 py-4 transition-colors hover:bg-white/5"><BookOpenCheck size={16} className="text-neutral-500" /><span className="flex-1 text-sm">{module.title}<span className="mt-1 block text-xs text-neutral-500">{progress.completed}/{progress.total} {t("lecciones · Nivel")}{' '}{module.level}</span></span><ArrowRight size={15} className="text-neutral-500 transition-transform group-hover:translate-x-1" /></Link> })}</div></details>)}
        </section>
        <aside className="space-y-7 lg:w-80 lg:shrink-0">
          {placement && <section className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><p className="text-xs uppercase tracking-widest text-neutral-500">{t('Tu punto de partida')}</p><h2 className="mt-3 text-xl">{recommendedLevel?.name ?? t('Descubre tu nivel')}</h2><p className="mt-2 text-sm leading-6 text-neutral-400">{placement ? `${t('Última evaluación:')} ${assessmentCorrect}/${assessmentTotal}. ${t('Usa esta recomendación para orientar tu estudio.')}` : t('Una evaluación inicial te ayuda a elegir por dónde comenzar.')}</p><Link to="/onboarding?retake=1" className="studio-link mt-4">{placement ? t('Repetir evaluación') : t('Evaluar mi nivel')} <ArrowRight size={15} /></Link></section>}
          <section><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-sm font-medium">{t("Actividad")}</h2><div className="flex gap-1" role="group" aria-label="Período de actividad">{([['week', 'Week'], ['month', 'Month'], ['all', 'All time']] as const).map(([range,label]) => <button key={range} onClick={() => setActivityRange(range)} aria-pressed={activityRange === range} className={`rounded-full px-2 py-1 pointer-coarse:px-3 pointer-coarse:py-2 text-xs ${activityRange === range ? 'bg-white text-black' : 'text-neutral-500 hover:text-white'}`}>{t(label)}</button>)}</div></div><LearningProgressChart data={visibleProgressData} /></section>
        </aside>
      </div>
      {completedTopics[0] && <p className="border-t border-white/10 pt-5 text-sm text-neutral-500">{t("Última lección completada:")}{' '}<span className="text-neutral-300">{completedTopics[0].title}</span></p>}
    </div>
  )
}
function Metric({ icon: Icon, label, value }: { icon: typeof BookOpenCheck; label: string; value: string }) {
  return <div className="min-w-32 flex-1"><p className="flex items-center gap-2 text-xs text-neutral-500"><Icon size={14} />{label}</p><p className="mt-2 text-2xl font-light">{value}</p></div>
}
function QuickAction({ to, icon: Icon, label, detail }: { to: string; icon: typeof Timer; label: string; detail: string }) {
  return <Link to={to} className="studio-action group flex-1 rounded-2xl border border-white/10 p-5"><div className="mb-5 flex justify-between"><Icon size={22} className="text-neutral-400" /><ArrowRight size={16} className="text-neutral-500 transition-transform group-hover:translate-x-1" /></div><h3 className="font-medium">{label}</h3><p className="mt-2 text-xs leading-5 text-neutral-500">{detail}</p></Link>
}
