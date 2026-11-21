import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Coffee, Brain, CheckCircle2, Clock } from 'lucide-react'
import { useTopics, usePomodoroSessions, useLogPomodoroSession } from '@/lib/data-hooks'
import { Card, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectItem } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import type { PomodoroMode } from '@/types'
import { useLocale } from '@/lib/locale'

// ── Pomodoro config ──────────────────────────────────────────────────────────
const MODES: Record<PomodoroMode, { label: string; minutes: number; color: string }> = {
  work:        { label: 'Focus',      minutes: 25, color: 'var(--color-accent)' },
  'short-break': { label: 'Short Break', minutes: 5,  color: 'var(--color-success)' },
  'long-break':  { label: 'Long Break',  minutes: 15, color: 'var(--color-info)' },
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export function PomodoroTimer({ compact = false, initialTopicId = null }: { compact?: boolean; initialTopicId?: string | null }) {
  const { t } = useLocale()
  const { data: topics = [] } = useTopics()
  const { data: rawSessions = [] } = usePomodoroSessions()
  const logSessionMut = useLogPomodoroSession()
  const pomodoroSessions = rawSessions.map((s: any) => ({ id: s.id, date: s.date, durationMinutes: s.duration_minutes, topicId: s.topic_id }))

  const [mode, setMode] = useState<PomodoroMode>('work')
  const [secondsLeft, setSecondsLeft] = useState(MODES.work.minutes * 60)
  const [running, setRunning] = useState(false)
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initialTopicId)
  const [sessionsToday, setSessionsToday] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const hasLogged = useRef(false)

  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => { setSelectedTopicId(initialTopicId) }, [initialTopicId])

  useEffect(() => {
    const count = pomodoroSessions.filter((s) => s.date === today && s.durationMinutes >= MODES.work.minutes).length
    setSessionsToday(count)
  }, [pomodoroSessions, today])

  const switchMode = useCallback((m: PomodoroMode) => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMode(m); setRunning(false); setSecondsLeft(MODES[m].minutes * 60); hasLogged.current = false
  }, [])

  useEffect(() => {
    if (!running) { if (intervalRef.current) clearInterval(intervalRef.current); return }
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current!)
          setRunning(false)
          if (!hasLogged.current) {
            hasLogged.current = true
            if (mode === 'work') logSessionMut.mutate({ durationMinutes: MODES.work.minutes, topicId: selectedTopicId })
          }
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running, mode, selectedTopicId, logSessionMut])

  // Update title bar while running
  useEffect(() => {
    if (running) document.title = `${formatTime(secondsLeft)} — ${MODES[mode].label} | IT Career Roadmap`
    else document.title = 'IT Career Roadmap'
    return () => { document.title = 'IT Career Roadmap' }
  }, [running, secondsLeft, mode])

  const total = MODES[mode].minutes * 60
  const pct = ((total - secondsLeft) / total) * 100
  const circumference = 2 * Math.PI * 90
  const color = MODES[mode].color

  const todaySessions = pomodoroSessions.filter((s) => s.date === today)
  const todayMinutes = todaySessions.reduce((sum, s) => sum + s.durationMinutes, 0)

  if (compact) return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(MODES) as PomodoroMode[]).map((m) => (
          <button key={m} type="button" onClick={() => switchMode(m)}
            className={cn('rounded-full border px-3 py-1.5 text-xs font-medium transition-colors', mode === m ? 'border-current text-text-primary' : 'border-border text-text-muted hover:text-text-secondary')}
            style={mode === m ? { color: MODES[m].color, borderColor: MODES[m].color, backgroundColor: `color-mix(in oklab, ${MODES[m].color} 12%, transparent)` } : {}}>
            {MODES[m].label}
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-4 py-2">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg className="absolute inset-0 -rotate-90" width="144" height="144" viewBox="0 0 220 220" aria-hidden="true">
            <circle cx="110" cy="110" r="90" fill="none" stroke="var(--color-surface-raised)" strokeWidth="10" />
            <circle cx="110" cy="110" r="90" fill="none" stroke={color} strokeWidth="10" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - pct / 100)} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="text-center"><p className="font-mono-tabular text-3xl font-bold text-text-primary">{formatTime(secondsLeft)}</p><p className="mt-1 text-xs text-text-muted" style={{ color }}>{MODES[mode].label}</p></div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Reiniciar temporizador" onClick={() => { if (intervalRef.current) clearInterval(intervalRef.current); setRunning(false); setSecondsLeft(MODES[mode].minutes * 60); hasLogged.current = false }}><RotateCcw size={16} /></Button>
            <Button size="lg" className="w-28 gap-2" onClick={() => setRunning((r) => !r)} style={{ backgroundColor: color, boxShadow: `0 0 20px -4px ${color}` }}>
              {running ? <><Pause size={18} />{t("Pause")}</> : <><Play size={18} />{t("Start")}</>}
            </Button>
          </div>
          <div className="w-full max-w-52">
            <label className="mb-1.5 block text-xs text-text-muted">{t("Studying topic")}</label>
            <Select value={selectedTopicId ?? undefined} onValueChange={(v) => setSelectedTopicId(v === '__none__' ? null : v)} placeholder={t("Select topic…")} className="w-full">
              <SelectItem value="__none__">{t("No specific topic")}</SelectItem>
              {topics.filter((t) => t.status !== 'completed' || t.id === selectedTopicId).map((t) => <SelectItem key={t.id} value={t.id}>{t.title}</SelectItem>)}
            </Select>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Timer */}
      <div className="lg:col-span-2">
        <Card className="p-6">
          {/* Mode selector */}
          <div className="mb-6 flex items-center gap-2">
            {(Object.keys(MODES) as PomodoroMode[]).map((m) => (
              <button key={m} onClick={() => switchMode(m)}
                className={cn('rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors',
                  mode === m ? 'border-current text-text-primary' : 'border-border text-text-muted hover:text-text-secondary')}
                style={mode === m ? { color: MODES[m].color, borderColor: MODES[m].color, backgroundColor: `color-mix(in oklab, ${MODES[m].color} 12%, transparent)` } : {}}>
                {MODES[m].label}
              </button>
            ))}
          </div>

          {/* Circular timer */}
          <div className="mx-auto flex w-fit flex-col items-center gap-6">
            <div className="relative flex h-[220px] w-[220px] items-center justify-center">
              <svg className="absolute inset-0 -rotate-90" width="220" height="220">
                <circle cx="110" cy="110" r="90" fill="none" stroke="var(--color-surface-raised)" strokeWidth="8" />
                <circle cx="110" cy="110" r="90" fill="none" stroke={color} strokeWidth="8"
                  strokeDasharray={circumference} strokeDashoffset={circumference * (1 - pct / 100)}
                  strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
              </svg>
              <div className="text-center">
                <p className="font-mono-tabular text-4xl font-bold text-text-primary">{formatTime(secondsLeft)}</p>
                <p className="mt-1 text-xs text-text-muted" style={{ color }}>{MODES[mode].label}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => { if (intervalRef.current) clearInterval(intervalRef.current); setRunning(false); setSecondsLeft(MODES[mode].minutes * 60); hasLogged.current = false }}>
                <RotateCcw size={16} />
              </Button>
              <Button size="lg" className="w-36 gap-2" onClick={() => setRunning((r) => !r)}
                style={{ backgroundColor: color, boxShadow: `0 0 20px -4px ${color}` }}>
                {running ? <><Pause size={18} />{t("Pause")}</> : <><Play size={18} />{t("Start")}</>}
              </Button>
            </div>

            {/* Topic selector */}
            <div className="w-full max-w-xs">
              <label className="mb-1.5 block text-xs text-text-muted">{t("Studying topic (optional)")}</label>
              <Select value={selectedTopicId ?? undefined} onValueChange={(v) => setSelectedTopicId(v === '__none__' ? null : v)} placeholder={t("Select topic…")} className="w-full">
                <SelectItem value="__none__">{t("No specific topic")}</SelectItem>
                {topics.filter((t) => t.status !== 'completed').map((t) => (
                  <SelectItem key={t.id} value={t.id}>{t.title}</SelectItem>
                ))}
              </Select>
            </div>
          </div>
        </Card>
      </div>

      {/* Stats sidebar */}
      <div className="flex flex-col gap-4">
        <Card className="p-4">
          <CardTitle className="mb-3 flex items-center gap-1.5 text-sm"><Brain size={14} />{t("Today's Study")}</CardTitle>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">{t("Sessions completed")}</span>
              <span className="font-mono-tabular font-semibold text-text-primary">{sessionsToday}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">{t("Minutes focused")}</span>
              <span className="font-mono-tabular font-semibold text-text-primary">{todayMinutes}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">{t("Hours focused")}</span>
              <span className="font-mono-tabular font-semibold text-text-primary">{(todayMinutes / 60).toFixed(1)}h</span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <CardTitle className="mb-3 flex items-center gap-1.5 text-sm"><Clock size={14} />{t("Session Log")}</CardTitle>
          {todaySessions.length === 0 ? (
            <p className="text-xs text-text-muted">{t("No sessions today yet.")}</p>
          ) : (
            <ul className="space-y-2">
              {[...todaySessions].reverse().slice(0, 6).map((s) => {
                const topic = s.topicId ? topics.find((t) => t.id === s.topicId) : null
                return (
                  <li key={s.id} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-text-secondary">
                      <CheckCircle2 size={11} className="text-success" />
                      {topic?.title ?? 'General study'}
                    </span>
                    <span className="font-mono-tabular text-text-muted">{s.durationMinutes}m</span>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Card className="p-4">
          <CardTitle className="mb-2 flex items-center gap-1.5 text-sm"><Coffee size={14} />{t("How It Works")}</CardTitle>
          <ul className="space-y-1 text-xs text-text-muted">
            <li>{t("• 25 min focus session = 1 Pomodoro")}</li>
            <li>{t("• After 4 Pomodoros, take a long break")}</li>
            <li>{t("• Each session adds to your study hours")}</li>
            <li>{t("• Sessions are logged to your activity streak")}</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}

export function Planner() {
  const { t } = useLocale()
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-5">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Planner")}</h1>
        <p className="mt-1 text-sm text-text-secondary">{t("Pomodoro timer — study in focused sessions and track your time automatically.")}</p>
      </div>
      <PomodoroTimer />
    </motion.div>
  )
}
