import { useEffect, useState } from 'react'
import { Check, Circle, LoaderCircle, RotateCcw, Trophy } from 'lucide-react'
import type { Topic } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useLocale } from '@/lib/locale'
import { insforge } from '@/lib/insforge'

type Question = { question: string; options: string[]; correctIndex: number; explanation: string }

export function PracticeAssessment({ topic, onPass }: { topic: Topic; onPass: () => void }) {
  const { language } = useLocale()
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const correctCount = questions.filter((question, index) => answers[index] === question.correctIndex).length
  const score = questions.length ? Math.round(correctCount / questions.length * 100) : 0
  const passed = submitted && score > 90

  useEffect(() => {
    setQuestions([])
    setAnswers({})
    setSubmitted(false)
    setError('')
  }, [topic.id, language])

  async function loadQuiz() {
    setLoading(true)
    setError('')
    try {
      const { data, error: queryError } = await insforge.database
        .from('lesson_assessment_banks')
        .select('questions')
        .eq('topic_id', topic.id)
        .eq('language', language)
        .maybeSingle()
      if (queryError) throw queryError
      const bank = data?.questions
      if (!Array.isArray(bank) || bank.length < 10 || bank.length > 15 || bank.some((item) =>
        !item || typeof item.question !== 'string' || !Array.isArray(item.options) || item.options.length !== 4 ||
        !Number.isInteger(item.correctIndex) || item.correctIndex < 0 || item.correctIndex > 3 ||
        typeof item.explanation !== 'string'
      )) throw new Error('ASSESSMENT_BANK_UNAVAILABLE')
      setQuestions(bank as Question[])
      setAnswers({})
      setSubmitted(false)
    } catch (reason) {
      console.error('Unable to load the preloaded lesson assessment.', { topicId: topic.id, language, reason })
      setError(language === 'es'
        ? 'Este examen aún no está disponible. Inténtalo más tarde.'
        : 'This exam is not available yet. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-accent-strong">{language === 'es' ? 'PRÁCTICA · 12 PREGUNTAS' : 'PRACTICE · 12 QUESTIONS'}</p>
            <CardTitle className="mt-2">{language === 'es' ? 'Demuestra lo que aprendiste' : 'Test what you learned'}</CardTitle>
            <p className="mt-1 text-sm text-text-muted">{language === 'es' ? 'Preguntas de esta lección. Debes superar el 90% para aprobar.' : 'Questions from this lesson. Score above 90% to pass.'}</p>
          </div>
          {questions.length > 0 && <span className="shrink-0 font-mono text-sm text-text-secondary">{Object.keys(answers).length}/{questions.length}</span>}
        </CardHeader>
        <CardContent className="space-y-4">
          {questions.length === 0 ? (
            <Button onClick={loadQuiz} disabled={loading} className="gap-2">
              {loading ? <LoaderCircle className="animate-spin" size={15} /> : <Circle size={15} />}
              {loading ? (language === 'es' ? 'Cargando examen…' : 'Loading exam…') : (language === 'es' ? 'Comenzar examen' : 'Start exam')}
            </Button>
          ) : (
            <>
              {questions.map((question, index) => (
                <fieldset key={`${index}-${question.question}`} className="rounded-xl border border-border p-4">
                  <legend className="px-2 text-sm font-medium text-text-primary"><span className="mr-2 font-mono text-xs text-accent-strong">{String(index + 1).padStart(2, '0')}</span>{question.question}</legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex
                      const correct = submitted && optionIndex === question.correctIndex
                      const wrong = submitted && selected && !correct
                      return <button key={option} type="button" aria-pressed={selected} disabled={submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))} className={`rounded-lg border px-3 py-2 text-left text-sm transition ${correct ? 'border-success/50 bg-success-soft text-success' : wrong ? 'border-danger/50 bg-danger-soft text-danger' : selected ? 'border-accent/60 bg-accent-soft text-text-primary' : 'border-border bg-ink text-text-secondary hover:border-accent/50'}`}>{option}</button>
                    })}
                  </div>
                  {submitted && <p className="mt-3 text-xs leading-relaxed text-text-muted">{question.explanation}</p>}
                </fieldset>
              ))}
              {submitted ? (
                <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${passed ? 'border-success/40 bg-success-soft' : 'border-warning/40 bg-warning-soft'}`}>
                  <p className="flex items-center gap-2 text-sm font-medium text-text-primary">{passed ? <Trophy size={16} /> : <Circle size={15} />}{language === 'es' ? `Resultado: ${score}% · ${passed ? 'Aprobado' : 'Necesitas más del 90%'}` : `Score: ${score}% · ${passed ? 'Passed' : 'You need more than 90%'}`}</p>
                  <Button variant="secondary" onClick={() => { setAnswers({}); setSubmitted(false) }} className="gap-2"><RotateCcw size={14} />{language === 'es' ? 'Repetir examen' : 'Retake exam'}</Button>
                </div>
              ) : (
                <Button disabled={Object.keys(answers).length !== questions.length} onClick={() => { setSubmitted(true); if (score > 90) onPass() }} className="gap-2">
                  <Check size={15} />{language === 'es' ? 'Evaluar respuestas' : 'Grade answers'}
                </Button>
              )}
            </>
          )}
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        </CardContent>
      </Card>
    </div>
  )
}
