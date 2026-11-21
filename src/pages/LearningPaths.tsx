import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, CheckCircle2, ChevronRight, Circle, Clock3, Compass, GraduationCap, Shield, Video } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useTopics } from '@/lib/data-hooks'
import { useAuth } from '@/lib/auth'
import { insforge } from '@/lib/insforge'
import { useQuery } from '@tanstack/react-query'
import { CERTIFICATION_PREPARATION, CURRICULUM_MODULES, CURRICULUM_PATHS, CURRICULUM_RESOURCES, PROFICIENCY_LEVELS, getModuleProgress, getPathProgress, nextPathTopic, recommendPath } from '@/data/curriculum'
import { PageLoader } from '@/components/shared/PageLoader'
import { useLocale } from '@/lib/locale'

const resourceById = new Map(CURRICULUM_RESOURCES.map((resource) => [resource.id, resource]))
const levelName = (level: number) => PROFICIENCY_LEVELS.find((item) => item.level === level)?.name ?? PROFICIENCY_LEVELS[0].name

export function LearningPaths() {
  const { t } = useLocale()
  const { user } = useAuth()
  const { data: topics = [], isLoading: topicsLoading } = useTopics()
  const [selectedPathId, setSelectedPathId] = useState<string | null>(null)
  const { data: assessment, isLoading: assessmentLoading } = useQuery({
    queryKey: ['placement-learning-path', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await insforge.database.from('placement_assessments')
        .select('recommended_level, goal, domain_scores').eq('user_id', user!.id)
        .order('created_at', { ascending: false }).limit(1)
      if (error) throw new Error(error.message)
      return data?.[0] ?? null
    },
  })

  if (topicsLoading || assessmentLoading) return <PageLoader label="Cargando rutas de aprendizaje…" />

  const recommendedId = assessment ? recommendPath(assessment.goal, assessment.domain_scores as Record<string, { percent?: number }>) : 'cybersecurity'
  const activePath = CURRICULUM_PATHS.find((path) => path.id === (selectedPathId ?? recommendedId)) ?? CURRICULUM_PATHS[0]
  const nextId = nextPathTopic(activePath.id, topics)
  const nextTopic = topics.find((topic) => topic.id === nextId)

  return <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
    <header>
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-text-muted"><Compass size={14} /> {t("Academia")}</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-text-primary">{t("Rutas de aprendizaje")}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary">{t("1. Elige una ruta. 2. Abre tu siguiente lección. 3. Practica y guarda tu avance. Puedes explorar cualquier nivel; no necesitas terminar una evaluación para empezar.")}</p>
    </header>


    <section data-tour="paths" aria-labelledby="paths-title">
      <div className="mb-3"><h2 id="paths-title" className="font-display text-lg font-semibold text-text-primary">{t("Elige una ruta")}</h2><p className="mt-1 text-xs text-text-muted">{t("Puedes cambiar de ruta cuando quieras; el avance de las lecciones se conserva.")}</p></div>
      <div className="grid gap-3 md:grid-cols-2">
        {CURRICULUM_PATHS.map((path) => {
          const progress = getPathProgress(path.id, topics)
          const recommended = path.id === recommendedId
          return <button key={path.id} type="button" onClick={() => setSelectedPathId(path.id)} aria-pressed={activePath.id === path.id} className={`rounded-xl border bg-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${activePath.id === path.id ? 'border-accent/50 bg-accent-soft' : 'border-border hover:border-border-strong'}`}>
            <div className="flex items-start justify-between gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-ink text-text-secondary">{path.id === 'cybersecurity' ? <Shield size={18} /> : <BookOpen size={18} />}</span>{recommended && <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-text-primary">{t("Recomendada")}</span>}</div>
            <h3 className="mt-4 text-base font-semibold text-text-primary">{path.title}</h3><p className="mt-1 min-h-10 text-sm leading-relaxed text-text-secondary">{path.description}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-text-muted"><span>{progress.completedModules}/{progress.totalModules} {t("módulos ·")}{' '}{progress.completed}/{progress.total} {t("lecciones")}</span><span>{progress.percent}%</span></div><Progress value={progress.percent} className="mt-2" />
          </button>
        })}
      </div>
    </section>

    <section aria-labelledby="active-path-title" className="scroll-mt-4">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs uppercase tracking-wide text-text-muted">{t("Ruta seleccionada")}</p><h2 id="active-path-title" className="mt-1 font-display text-xl font-semibold text-text-primary">{activePath.title}</h2></div>{nextTopic && <Link to={`/learning-tracker/${nextTopic.id}`} className="inline-flex items-center gap-2 rounded-lg bg-gradient-accent px-4 py-2.5 text-sm font-medium text-on-accent hover:opacity-90">{t("Continuar:")}{' '}{nextTopic.title}<ChevronRight size={15} /></Link>}</div>
      <div className="mt-4 flex flex-col gap-4">
        {activePath.phaseGroups.map((phase, phaseIndex) => <Card key={phase.title}>
          <CardHeader className="pb-2"><p className="text-[11px] uppercase tracking-wide text-text-muted">{phase.title}</p><CardTitle className="text-text-primary">{phaseIndex === 0 ? 'Base técnica' : phaseIndex === activePath.phaseGroups.length - 1 ? 'Integración y práctica' : 'Desarrollo progresivo'}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {phase.moduleIds.map((moduleId) => {
              const module = CURRICULUM_MODULES.find((item) => item.id === moduleId)!
              const progress = getModuleProgress(module, topics)
              const moduleResources = module.resourceIds.map((id) => resourceById.get(id)).filter((item) => item !== undefined)
              return <details key={module.id} open={module.topicIds.includes(nextId ?? "")} className="group rounded-lg border border-border bg-ink/60 open:bg-ink">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-text-muted">{progress.percent === 100 ? <CheckCircle2 size={16} /> : <span className="font-mono-tabular text-xs">{module.level}</span>}</span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-text-primary">{module.title}</span><span className="mt-1 block text-xs text-text-muted">{t("Nivel sugerido")}{' '}{module.level} · {levelName(module.level)} · {progress.completed}/{progress.total} {t("lecciones")}</span></span>
                  <span className="hidden w-28 sm:block"><Progress value={progress.percent} /></span><ChevronRight className="transition-transform group-open:rotate-90" size={16} aria-hidden />
                </summary>
                <div className="border-t border-border px-4 pb-4 pt-3">
                  <p className="text-sm leading-relaxed text-text-secondary">{module.summary}</p>
                  <h4 className="mt-4 text-xs font-semibold uppercase tracking-wide text-text-muted">{t("Al terminar podrás")}</h4><ul className="mt-2 grid gap-1.5 sm:grid-cols-2">{module.objectives.map((objective) => <li key={objective} className="flex gap-2 text-xs leading-relaxed text-text-secondary"><span className="text-text-muted">•</span>{objective}</li>)}</ul>
                  <div className="mt-4 rounded-lg border border-border bg-surface p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">{t("Ejercicio práctico")}</p><p className="mt-1 text-sm leading-relaxed text-text-secondary">{module.exercise}</p></div>
                  <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)]">
                    <div><h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">{t("Lecciones · completa una a la vez")}</h4><ol className="space-y-1.5">{module.topicIds.map((id, index) => { const topic = topics.find((item) => item.id === id); return <li key={id}><Link data-tour={index === 0 && phaseIndex === 0 && moduleId === activePath.phaseGroups[0].moduleIds[0] ? "lesson" : undefined} to={`/learning-tracker/${id}`} className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-text-secondary hover:bg-surface hover:text-text-primary"><span className="w-5 text-right font-mono-tabular text-[10px] text-text-muted">{index + 1}</span>{topic?.status === 'completed' ? <CheckCircle2 size={14} className="text-success" /> : <Circle size={14} className="text-text-muted" />}<span className="min-w-0 flex-1 truncate">{topic?.title ?? id}</span>{topic && <span className="hidden items-center gap-1 text-[10px] text-text-muted sm:flex"><Clock3 size={11} />{topic.estimatedHours} h</span>}</Link></li>})}</ol></div>
                    <div><h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">{t("Recursos seleccionados")}</h4><ul className="space-y-2">{moduleResources.map((resource) => <li key={resource.id}><a href={resource.url} target="_blank" rel="noopener noreferrer" className="group/link flex gap-2 rounded-md border border-border bg-surface p-2.5 hover:border-border-strong"><span className="mt-0.5 text-text-muted">{resource.kind === 'video' ? <Video size={14} /> : resource.kind === 'certificacion' ? <GraduationCap size={14} /> : <BookOpen size={14} />}</span><span className="min-w-0"><span className="flex items-start gap-1 text-xs font-medium text-text-primary">{resource.title}<ArrowUpRight size={11} className="mt-0.5 shrink-0 text-text-muted" /></span><span className="mt-1 block text-[10px] text-text-muted">{resource.provider} · {resource.access}</span><span className="mt-1 block text-[10px] leading-relaxed text-text-muted">{resource.note}</span></span></a></li>)}</ul></div>
                  </div>
                </div>
              </details>
            })}
          </CardContent>
        </Card>)}
      </div>
    </section>

    <details className="rounded-xl border border-border p-4"><summary className="cursor-pointer text-sm text-text-secondary">{t("Entender los cinco niveles")}</summary><section className="mt-4" aria-labelledby="levels-title">
      <div className="mb-3 flex items-end justify-between gap-4"><div><h2 id="levels-title" className="font-display text-lg font-semibold text-text-primary">{t("Niveles de competencia")}</h2><p className="mt-1 text-xs text-text-muted">{t("Son hitos de aprendizaje, no rangos profesionales ni certificaciones.")}</p></div>{assessment && <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-text-secondary">{t("Recomendación: nivel")}{' '}{assessment.recommended_level}</span>}</div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {PROFICIENCY_LEVELS.map((level) => <Card key={level.level} className={`h-full ${assessment?.recommended_level === level.level ? 'border-border-strong' : ''}`}>
          <CardContent className="p-4"><p className="font-mono-tabular text-xs text-text-muted">{t("NIVEL")}{' '}{level.level}</p><h3 className="mt-1 text-sm font-semibold text-text-primary">{level.name}</h3><p className="mt-2 text-xs leading-relaxed text-text-secondary">{level.milestone}</p></CardContent>
        </Card>)}
      </div>
    </section></details>

    <section aria-labelledby="cert-paths-title">
      <div className="mb-3 flex items-center gap-2"><GraduationCap size={18} className="text-text-muted" /><div><h2 id="cert-paths-title" className="font-display text-lg font-semibold text-text-primary">{t("Preparación para certificaciones")}</h2><p className="mt-1 text-xs text-text-muted">{t("Aprender, recibir un reconocimiento de curso y obtener una certificación profesional son resultados distintos.")}</p></div></div>
      <div className="mb-3 grid gap-2 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-3"><p className="text-xs font-semibold text-text-primary">{t("Curso y certificado de finalización")}</p><p className="mt-1 text-xs leading-relaxed text-text-muted">{t("Acredita completar un curso cuando el proveedor lo ofrece; no demuestra por sí solo dominio profesional.")}</p></div>
        <div className="rounded-lg border border-border bg-surface p-3"><p className="text-xs font-semibold text-text-primary">{t("Insignia digital")}</p><p className="mt-1 text-xs leading-relaxed text-text-muted">{t("Reconoce un curso o hito concreto según las reglas del proveedor; no equivale automáticamente a una certificación.")}</p></div>
        <div className="rounded-lg border border-border bg-surface p-3"><p className="text-xs font-semibold text-text-primary">{t("Certificación profesional")}</p><p className="mt-1 text-xs leading-relaxed text-text-muted">{t("Credencial oficial que requiere cumplir el proceso indicado por el emisor, normalmente aprobar un examen separado.")}</p></div>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">{CERTIFICATION_PREPARATION.map((cert) => <Card key={cert.title}>
        <CardHeader><p className="text-[11px] uppercase tracking-wide text-text-muted">{cert.level}</p><CardTitle className="text-text-primary">{cert.title}</CardTitle></CardHeader>
        <CardContent><p className="text-sm leading-relaxed text-text-secondary">{cert.prep}</p><p className="mt-3 text-sm leading-relaxed text-text-secondary">{cert.award}</p><p className="mt-3 rounded-lg border border-border bg-ink px-3 py-2 text-xs text-text-muted">{cert.price}</p><div className="mt-3 flex flex-wrap gap-2">{cert.resourceIds.map((id) => { const resource = resourceById.get(id)!; return <a key={id} href={resource.url} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-2.5 py-1.5 text-xs text-text-secondary hover:border-border-strong hover:text-text-primary">{resource.title}<ArrowUpRight size={11} className="ml-1 inline" /></a> })}</div></CardContent>
      </Card>)}</div>
    </section>
  </div>
}
