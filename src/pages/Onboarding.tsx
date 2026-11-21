import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageLoader } from '@/components/shared/PageLoader'
import { useAuth } from '@/lib/auth'
import { insforge } from '@/lib/insforge'
import { PLACEMENT_GOALS, PLACEMENT_QUESTIONS, PLACEMENT_VERSION, scorePlacement, type PlacementAnswers } from '@/data/placement'
import { useLocale } from '@/lib/locale'

const LEVELS = ['Principiante absoluto', 'Fundamentos', 'En desarrollo', 'Intermedio', 'Práctica avanzada']

export function Onboarding() {
  const { t } = useLocale()
  const { user } = useAuth()
  const qc = useQueryClient()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<PlacementAnswers>({})
  const [goal, setGoal] = useState<string>('')
  const [experience, setExperience] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const { data: latest, isLoading, isError } = useQuery({
    queryKey: ['placement-assessment', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await insforge.database.from('placement_assessments').select('id')
        .eq('user_id', user!.id).order('created_at', { ascending: false }).limit(1)
      if (error) throw new Error(error.message)
      return data?.[0] ?? null
    },
  })

  if (isLoading) return <PageLoader label="Cargando tu evaluación…" />
  if (isError) return <main className="mx-auto max-w-2xl p-6" role="alert">{t("No pudimos cargar tu evaluación. Actualiza la página para intentarlo de nuevo.")}</main>
  if (latest && searchParams.get('retake') !== '1') return <main className="p-8 text-sm">{t("Ya completaste esta evaluación.")}{' '}<button className="underline" onClick={() => navigate('/')}>{t("Volver al inicio")}</button></main>

  const question = PLACEMENT_QUESTIONS[step]
  const result = scorePlacement(answers)
  const finish = async () => {
    if (!user || Object.keys(answers).length !== PLACEMENT_QUESTIONS.length || !goal) return
    setSaving(true)
    setError('')
    const { error } = await insforge.database.from('placement_assessments').insert([{
      user_id: user.id, assessment_version: PLACEMENT_VERSION, answers,
      domain_scores: result.domains, recommended_level: result.level, goal, prior_experience: experience,
    }])
    setSaving(false)
    if (error) { setError('No se pudo guardar el resultado. Inténtalo de nuevo.'); return }
    await qc.invalidateQueries({ queryKey: ['placement-assessment', user.id] })
    await qc.invalidateQueries({ queryKey: ['placement-summary', user.id] })
    navigate('/')
  }

  return <main className="mx-auto flex min-h-[75vh] max-w-3xl items-center py-8">
    <Card className="w-full">
      <CardHeader className="px-6 pt-6 sm:px-8">
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-text-muted"><ShieldCheck size={14} /> {t("Evaluación de inicio ·")}{' '}{step < PLACEMENT_QUESTIONS.length ? `${step + 1} de ${PLACEMENT_QUESTIONS.length}` : 'Tu perfil'}</p>
        <CardTitle className="pt-2 text-2xl text-text-primary">{t("Tu ruta, a partir de lo que ya sabes")}</CardTitle>
        <p className="text-sm leading-relaxed text-text-secondary">{t("Responde sin buscar las respuestas. El resultado recomienda un punto de partida; no limita los temas que puedes estudiar.")}</p>
      </CardHeader>
      <CardContent className="px-6 pb-7 sm:px-8">
        {step < PLACEMENT_QUESTIONS.length ? <section aria-labelledby="placement-question" className="mt-4">
          <p className="mb-2 text-xs text-text-muted">{t("Dominio:")}{' '}{question.domain.replace('_', ' ')}</p>
          <h2 id="placement-question" className="mb-5 text-lg font-medium text-text-primary">{question.question}</h2>
          <fieldset className="grid gap-2">
            <legend className="sr-only">{t("Elige una respuesta")}</legend>
            {question.options.map((option, index) => <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${answers[question.id] === index ? 'border-border-strong bg-surface-hover text-text-primary' : 'border-border text-text-secondary hover:bg-surface-hover/60'}`}>
              <input type="radio" name={question.id} checked={answers[question.id] === index} onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: index }))} className="accent-white" />{option}
            </label>)}
          </fieldset>
        </section> : <section className="mt-4 space-y-5">
          <div><h2 className="text-lg font-medium text-text-primary">{t("¿Qué te gustaría lograr?")}</h2><div className="mt-3 grid gap-2 sm:grid-cols-2">{PLACEMENT_GOALS.map((item) => <label key={item} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm ${goal === item ? 'border-border-strong bg-surface-hover text-text-primary' : 'border-border text-text-secondary'}`}><input type="radio" name="goal" checked={goal === item} onChange={() => setGoal(item)} className="accent-white" />{item}</label>)}</div></div>
          <label className="block text-sm text-text-secondary">{t("Experiencia o estudios previos")}{' '}<span className="text-text-muted">{t("(opcional)")}</span><textarea value={experience} onChange={(event) => setExperience(event.target.value.slice(0, 500))} maxLength={500} rows={3} className="mt-2 w-full rounded-lg border border-border bg-ink px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-white/50" placeholder="Cursos, proyectos o experiencia relevante…" /></label>
          <div className="rounded-lg border border-border bg-surface p-4"><p className="text-xs uppercase tracking-wide text-text-muted">{t("Recomendación inicial")}</p><p className="mt-1 text-xl font-semibold text-text-primary">{t("Nivel")}{' '}{result.level} · {LEVELS[result.level]}</p><p className="mt-2 text-sm text-text-secondary">{result.correct} {t("de")}{' '}{result.total} {t("respuestas correctas. Es una orientación breve, no una certificación ni una medición completa de competencia.")}</p><div className="mt-3 grid grid-cols-2 gap-2 text-xs text-text-muted">{Object.entries(result.domains).map(([domain, score]) => <p key={domain}>{domain.replace('_', ' ')}: {score.correct}/{score.total}</p>)}</div></div>
        </section>}
        {error && <p className="mt-4 text-sm text-danger" role="alert">{error}</p>}
        <div className="mt-6 flex justify-between gap-3"><Button variant="secondary" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0 || saving}><ArrowLeft size={15} />{t("Anterior")}</Button>{step < PLACEMENT_QUESTIONS.length ? <Button onClick={() => setStep((value) => value + 1)} disabled={answers[question.id] === undefined}>{t("Siguiente")}<ArrowRight size={15} /></Button> : <Button onClick={finish} disabled={!goal || saving}>{saving ? 'Guardando…' : 'Guardar y comenzar'}<Check size={15} /></Button>}</div>
      </CardContent>
    </Card>
  </main>
}
