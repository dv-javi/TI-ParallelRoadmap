import { useState } from 'react'
import { Check, Circle, ExternalLink, Play, RotateCcw } from 'lucide-react'
import type { Topic } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useLocale } from '@/lib/locale'
import { Textarea } from '@/components/ui/textarea'

type LessonVideo = { id: string; title: string; source: string }
const videos: Record<string, Partial<Record<'en' | 'es', LessonVideo>>> = {
  'hardware-fundamentals': {
    en: { id: 'DV62ECTmJbo', title: 'Every Computer Component Explained for Beginners', source: 'explain dot exe' },
    es: { id: 'vneuc5MgCOE', title: '¿Qué hace cada componente de un PC? Curso de hardware', source: 'Curso de soporte IT' },
  },
  'linux-fundamentals': { en: { id: 'sWbUDq4S6Y8', title: 'Introduction to Linux — Full Course', source: 'freeCodeCamp.org' } },
  'networking-basics': { en: { id: 'u8AYAr0Fus8', title: 'Network Fundamentals Explained', source: 'Cisco' } },
  'tcp-ip': { en: { id: 'qiQR5rTSshw', title: 'Computer Networking Full Course', source: 'freeCodeCamp.org' } },
  aws: { en: { id: 'miij_0HkBws', title: 'AWS IAM Roles', source: 'Amazon Web Services' } },
  iam: { en: { id: 'miij_0HkBws', title: 'AWS IAM Roles', source: 'Amazon Web Services' } },
  'security-fundamentals': { en: { id: 'M-JJTIDCplo', title: 'SC-900: Security, Compliance, and Identity', source: 'Microsoft Learn' } },
  mfa: { en: { id: 'M-JJTIDCplo', title: 'SC-900: Security, Compliance, and Identity', source: 'Microsoft Learn' } },
  git: { en: { id: 'NUELGzIHT-I', title: 'GitHub and Git — Beginner Guide', source: 'YouTube' } },
  github: { en: { id: 'NUELGzIHT-I', title: 'GitHub and Git — Beginner Guide', source: 'YouTube' } },
  'english-for-it': {
    en: { id: 'qhEVfNHHS9s', title: 'English for IT Professionals · Programming vocabulary', source: "Paul's Language School" },
    es: { id: 'AA3_h0uSp1A', title: 'Inglés técnico para programar', source: 'TodoCode' },
  },
  python: { en: { id: '89cbCbWrM4U', title: 'CS50x — Introduction to Computer Science', source: 'Harvard CS50' } },
}

export function LessonPlayer({ topic, onCompletePractice }: { topic: Topic; onCompletePractice: () => void }) {
  const { language, t } = useLocale()
  const video = videos[topic.id]?.[language]
  const [playing, setPlaying] = useState(false)
  const [writtenAnswer, setWrittenAnswer] = useState('')
  const [answerResult, setAnswerResult] = useState<{ score: number; correct: boolean; feedback: string } | null>(null)
  const [checkingAnswer, setCheckingAnswer] = useState(false)
  const [answerError, setAnswerError] = useState('')
  const question = topic.quiz[0]
  const practice = topic.checklist[0]
  const writtenQuestion = t(topic.interviewQuestions[0] ?? topic.overview)
  const wordCount = writtenAnswer.trim() ? writtenAnswer.trim().split(/\s+/).filter(Boolean).length : 0
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topic.title} ${language === 'es' ? 'tutorial explicado en español' : 'beginner tutorial English'}`)}`

  async function checkWrittenAnswer() {
    setCheckingAnswer(true)
    setAnswerError('')
    setAnswerResult(null)
    try {
      const response = await fetch('/api/lesson-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate-answer', language, prompt: writtenQuestion, answer: writtenAnswer,
          topic: { title: t(topic.title), overview: t(topic.overview), theory: t(topic.theory), concepts: topic.concepts.map(t), objectives: topic.checklist.map((item) => t(item.label)) },
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? 'Unable to evaluate the answer.')
      setAnswerResult(result)
    } catch (reason) {
      setAnswerError(reason instanceof Error ? reason.message : 'Unable to evaluate the answer.')
    } finally {
      setCheckingAnswer(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Card className="overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-black">
          {playing && video ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_45%,var(--color-accent-soft),transparent_55%),linear-gradient(135deg,#111,#030303)] p-6 text-center">
              <button
                type="button"
                onClick={() => video && setPlaying(true)}
                disabled={!video}
                aria-label={language === 'es' ? `Reproducir ${video?.title ?? topic.title}` : `Play ${video?.title ?? topic.title}`}
                className="rounded-full border border-accent/40 bg-black/60 p-5 text-accent-strong shadow-[0_0_48px_var(--color-accent-soft)] transition duration-200 hover:scale-110 hover:border-accent hover:shadow-[0_0_64px_var(--color-accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
              ><Play size={28} fill="currentColor" /></button>
              <div>
                <p className="font-display text-lg font-semibold text-white">{video?.title ?? t(topic.title)}</p>
                <p className="mt-1 text-xs text-neutral-400">{video?.source ?? (language === 'es' ? 'Video recomendado en español' : 'Recommended English video')}</p>
              </div>
              {video ? (
                <Button onClick={() => setPlaying(true)} className="gap-2"><Play size={15} fill="currentColor" />{language === 'es' ? 'Ver lección' : 'Play lesson'}</Button>
              ) : (
                <a href={searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm text-white transition hover:border-accent hover:text-accent-strong">
                  {language === 'es' ? 'Ver video recomendado en español' : 'Watch recommended English video'} <ExternalLink size={14} />
                </a>
              )}
              <p className="max-w-sm text-[10px] leading-relaxed text-neutral-500">
                {language === 'es' ? 'El reproductor de YouTube se conecta solo cuando pulsas Ver lección.' : 'YouTube loads only after you choose to play the lesson.'}
              </p>
            </div>
          )}
        </div>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-3">
          <span className="text-xs text-text-muted">{language === 'es' ? 'CLASE 01' : 'CLASS 01'} · {t(topic.title)}</span>
          {playing && <button type="button" onClick={() => setPlaying(false)} className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary"><RotateCcw size={13} />{language === 'es' ? 'Cerrar video' : 'Close video'}</button>}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="order-2">
          <CardContent className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-accent-strong">{language === 'es' ? 'DESPUÉS DEL VIDEO' : 'AFTER THE VIDEO'}</p>
            <h2 className="mt-2 font-display text-lg font-semibold text-text-primary">{language === 'es' ? 'Comprueba lo aprendido' : 'Check your understanding'}</h2>
            <div className="mt-4 space-y-3">
              <p className="text-sm leading-relaxed text-text-secondary">{t(question?.question ?? topic.interviewQuestions[0] ?? topic.overview)}</p>
              {question && <p className="text-[11px] text-text-muted">{language === 'es' ? 'Úsala como guía para redactar tu respuesta.' : 'Use this as a prompt for your written answer.'}</p>}
              <Textarea value={writtenAnswer} onChange={(event) => { setWrittenAnswer(event.target.value); setAnswerResult(null) }} rows={5} placeholder={language === 'es' ? 'Explica la idea con tus palabras e incluye un ejemplo…' : 'Explain the idea in your own words and include an example…'} aria-label={language === 'es' ? 'Tu respuesta' : 'Your answer'} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={`text-xs ${wordCount >= 50 ? 'text-success' : 'text-text-muted'}`}>{wordCount}/50 {language === 'es' ? 'palabras mínimas' : 'minimum words'}</span>
                <Button onClick={checkWrittenAnswer} disabled={wordCount < 50 || checkingAnswer} className="gap-2">{checkingAnswer ? <RotateCcw className="animate-spin" size={14} /> : <Check size={14} />}{checkingAnswer ? (language === 'es' ? 'Evaluando…' : 'Evaluating…') : (language === 'es' ? 'Evaluar con IA' : 'Check with AI')}</Button>
              </div>
              {answerResult && <div role="status" className={`rounded-lg border p-3 ${answerResult.correct ? 'border-success/40 bg-success-soft' : 'border-warning/40 bg-warning-soft'}`}><p className="text-sm font-semibold text-text-primary">{answerResult.correct ? (language === 'es' ? `Respuesta correcta · ${answerResult.score}%` : `Correct answer · ${answerResult.score}%`) : (language === 'es' ? `Necesita mejorar · ${answerResult.score}%` : `Needs improvement · ${answerResult.score}%`)}</p><p className="mt-1 text-sm leading-relaxed text-text-secondary">{answerResult.feedback}</p></div>}
              {answerError && <p role="alert" className="text-xs text-danger">{answerError}</p>}
            </div>
          </CardContent>
        </Card>

        <Card className="order-1">
          <CardContent className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-accent-strong">{language === 'es' ? 'PRÁCTICA RÁPIDA · 5 MIN' : 'QUICK PRACTICE · 5 MIN'}</p>
            <h2 className="mt-2 font-display text-lg font-semibold text-text-primary">{language === 'es' ? 'Aplícalo ahora' : 'Try it now'}</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{practice ? t(practice.label) : t(topic.miniProjects[0] ?? topic.title)}</p>
            <Button variant="secondary" onClick={onCompletePractice} disabled={!practice || practice.done} className="mt-4 gap-2">
              {practice?.done ? <Check size={14} /> : <Circle size={14} />}
              {practice?.done ? (language === 'es' ? 'Práctica completada' : 'Practice complete') : (language === 'es' ? 'Marcar práctica lista' : 'Mark practice done')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
