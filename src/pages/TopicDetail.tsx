import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  Code2,
  Link2,
  Video,
  GraduationCap,
  HelpCircle,
  ClipboardList,
  Lightbulb,
  Terminal,
  Trophy,
  Dumbbell,
  Rocket,
  AlertTriangle,
  ArrowRightCircle,
} from 'lucide-react'
import { useTopics, useSetTopicStatus, useUpdateTopicNotes, useToggleChecklistItem } from '@/lib/data-hooks'
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { CategoryBadge, DifficultyBadge, PriorityBadge, StatusBadge } from '@/components/shared/badges'
import { cn } from '@/lib/utils'
import { resourcesForCategory } from '@/data/learning-resources'
import { PageLoader } from '@/components/shared/PageLoader'
import { CURRICULUM_MODULES, CURRICULUM_RESOURCES } from '@/data/curriculum'
import { FloatingPomodoro } from '@/components/planner/FloatingPomodoro'
import { LessonPlayer } from '@/components/learning/LessonPlayer'
import { PracticeAssessment } from '@/components/learning/PracticeAssessment'
import { useLocale } from '@/lib/locale'
import { LESSON_GUIDES } from '@/data/lesson-guides'
import { LESSON_EXAMPLES } from '@/data/lesson-examples'

export function TopicDetail() {
  const { language, t } = useLocale()
  const { topicId } = useParams()
  const { data: topics = [], isLoading, isError } = useTopics()
  const setTopicStatus = useSetTopicStatus()
  const updateTopicNotes = useUpdateTopicNotes()
  const toggleChecklistItem = useToggleChecklistItem()

  const topic = topics.find((t) => t.id === topicId)

  const [notes, setNotes] = useState(topic?.notes ?? '')
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [notesSaving, setNotesSaving] = useState(false)
  const [notesSaved, setNotesSaved] = useState(false)

  useEffect(() => {
    setNotes(topic?.notes ?? '')
    setQuizAnswers({})
    setQuizSubmitted(false)
  }, [topicId, topic?.notes])

  if (isLoading) return <PageLoader label="Cargando lección…" />
  if (isError) return <p role="alert" className="p-8 text-danger">{t("No pudimos cargar la lección. Actualiza la página para reintentar.")}</p>
  if (!topic) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <p className="text-text-muted">{t("Topic not found.")}</p>
        <Link to="/learning-tracker">
          <Button variant="secondary">{t("← Back to Tracker")}</Button>
        </Link>
      </div>
    )
  }

  const extraResources = resourcesForCategory(topic.category)
  const checklistTotal = topic.checklist.length
  const checklistDone = topic.checklist.filter((c) => c.done).length
  const checklistPct = checklistTotal ? Math.round((checklistDone / checklistTotal) * 100) : 0
  const curriculumModule = CURRICULUM_MODULES.find((module) => module.topicIds.includes(topic.id))
  const curriculumResources = curriculumModule?.resourceIds
    .map((id) => CURRICULUM_RESOURCES.find((resource) => resource.id === id))
    .filter((resource) => resource !== undefined) ?? []
  const lessonGuide = LESSON_GUIDES[topic.id]?.[language]
  const workedExample = LESSON_EXAMPLES[topic.id]?.[language]

  const hasContent =
    topic.overview || topic.concepts.length > 0 || topic.theory || topic.commands.length > 0 ||
    topic.miniProjects.length > 0 || topic.commonMistakes.length > 0 || lessonGuide || workedExample

  const handleMarkComplete = () => {
    setTopicStatus.mutate({ id: topic.id, status: topic.status === 'completed' ? 'in-progress' : 'completed' })
  }

  const handleSaveNotes = async () => {
    setNotesSaving(true)
    updateTopicNotes.mutate(
      { id: topic.id, notes },
      {
        onSuccess: () => {
          setNotesSaved(true)
          setTimeout(() => setNotesSaved(false), 2000)
        },
        onSettled: () => setNotesSaving(false),
      }
    )
  }

  const quizScore = quizSubmitted
    ? topic.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto flex max-w-[1100px] flex-col gap-5"
    >
      <FloatingPomodoro key={topic.id} topicId={topic.id} />
      {/* Back nav */}
      <Link
        to="/learning-tracker"
        className="inline-flex w-fit items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <ArrowLeft size={14} />
        {t("Learning Tracker")}</Link>

      <LessonPlayer
        key={topic.id}
        topic={topic}
        onCompletePractice={() => {
          const practice = topic.checklist[0]
          if (practice) {
            toggleChecklistItem.mutate({ topicId: topic.id, itemId: practice.id, done: !practice.done })
          }
        }}
      />

      {/* Topic hero */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6">
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={topic.category} />
            <DifficultyBadge difficulty={topic.difficulty} />
            <PriorityBadge priority={topic.priority} />
            <StatusBadge status={topic.status} />
          </div>
          <h1 data-tour="lesson" className="font-display text-2xl font-semibold text-text-primary">{t(topic.title)}</h1>
          {topic.overview && (
            <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">{t(topic.overview)}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {topic.estimatedHours}{t("h estimated")}</span>
            {topic.startedAt && <span>{t("Started")}{' '}{topic.startedAt}</span>}
            {topic.completedAt && <span className="text-success">{t("✓ Completed")}{' '}{topic.completedAt}</span>}
          </div>
        </div>

        {/* Checklist progress + action */}
        <div className="flex flex-col items-end gap-3">
          {checklistTotal > 0 && (
            <div className="min-w-[160px]">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-text-muted">{t("Checklist")}</span>
                <span className="font-mono-tabular font-semibold text-text-primary">
                  {checklistDone}/{checklistTotal}
                </span>
              </div>
              <Progress value={checklistPct} />
            </div>
          )}
          <Button
            variant={topic.status === 'completed' ? 'secondary' : 'default'}
            onClick={handleMarkComplete}
            className="gap-2"
          >
            {topic.status === 'completed' ? (
              <>
                <CheckCircle2 size={15} />
                {t("Completed")}</>
            ) : (
              <>
                <Circle size={15} />
                {t("Mark Complete")}</>
            )}
          </Button>
        </div>
      </div>

      {curriculumModule && (
        <Card>
          <CardHeader className="pb-2">
            <p className="text-[11px] uppercase tracking-wide text-text-muted">{t("Lección de la unidad · Nivel sugerido")}{' '}{curriculumModule.level}</p>
            <CardTitle className="text-text-primary">{t(curriculumModule.title)}</CardTitle>
            <p className="text-sm leading-relaxed text-text-secondary">{t(curriculumModule.summary)}</p>
          </CardHeader>
          <CardContent className="grid gap-5 lg:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-text-muted">{t("Objetivos de aprendizaje")}</h2>
              <ul className="mt-2 space-y-2">{(topic.checklist.length ? topic.checklist.map((item) => item.label) : curriculumModule.objectives).map((objective) => <li key={objective} className="flex gap-2 text-sm text-text-secondary"><span aria-hidden="true" className="text-text-muted">•</span>{t(objective)}</li>)}</ul>
              <div className="mt-4 rounded-lg border border-border bg-ink p-3"><p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">{t("Ejercicio práctico")}</p><p className="mt-1 text-sm leading-relaxed text-text-secondary">{t(topic.miniProjects[0] ?? curriculumModule.exercise)}</p></div>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-text-muted">{t("Recursos seleccionados para la unidad")}</h2>
              <ul className="mt-2 space-y-2">{curriculumResources.map((resource) => <li key={resource.id}><a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-3 rounded-lg border border-border bg-ink px-3 py-2.5 hover:border-border-strong"><span><span className="block text-sm font-medium text-text-primary">{t(resource.title)}</span><span className="mt-1 block text-[11px] text-text-muted">{resource.provider} · {t(resource.access)}</span></span><span className="shrink-0 text-xs text-text-muted" aria-label={t("Opens in a new tab")}>↗</span></a></li>)}</ul>
            </div>
          </CardContent>
        </Card>
      )}

      {(setTopicStatus.isError || toggleChecklistItem.isError || updateTopicNotes.isError) && <p role="alert" className="text-sm text-danger">{t("No se pudo guardar el cambio. Tu texto sigue disponible; vuelve a intentarlo.")}</p>}
      {/* Content tabs */}
      <TabsRoot defaultValue="overview">
        <TabsList className="mb-0 flex-wrap">
          <TabsTrigger value="overview">
            <BookOpen size={13} />
            {t("1 · Entender")}</TabsTrigger>
          {topic.commands.length > 0 && (
            <TabsTrigger value="commands">
              <Terminal size={13} />
              {t("Commands")}</TabsTrigger>
          )}
          {topic.checklist.length > 0 && (
            <TabsTrigger data-tour="progress" value="checklist">
              <ClipboardList size={13} />
              {t("2 · Practicar")}</TabsTrigger>
          )}
          {topic.quiz.length > 0 && (
            <TabsTrigger value="quiz">
              <HelpCircle size={13} />
              {t("Comprobar")}</TabsTrigger>
          )}
          {(extraResources.length > 0 || topic.documentationLinks.length > 0 || topic.videoLinks.length > 0 || topic.courseLinks.length > 0) && (
            <TabsTrigger value="resources">
              <Link2 size={13} />
              {t("3 · Recursos")}</TabsTrigger>
          )}
          <TabsTrigger value="notes">
            <ClipboardList size={13} />
            {t("My Notes")}</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-4">
            {lessonGuide && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Lightbulb size={14} />
                    {language === 'es' ? 'Lección guiada' : 'Guided lesson'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">{lessonGuide}</p>
                  {workedExample && (
                    <section className="mt-5 rounded-lg border border-border bg-ink p-4" aria-labelledby="worked-example-title">
                      <h4 id="worked-example-title" className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                        {language === 'es' ? 'Ejemplo resuelto' : 'Worked example'}
                      </h4>
                      <p className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">{workedExample}</p>
                    </section>
                  )}
                  {topic.miniProjects[0] && (
                    <section className="mt-3 rounded-lg border border-border p-4" aria-labelledby="guided-practice-title">
                      <h4 id="guided-practice-title" className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                        {language === 'es' ? 'Ahora practícalo' : 'Now practice'}
                      </h4>
                      <p className="text-sm leading-relaxed text-text-secondary">{t(topic.miniProjects[0])}</p>
                    </section>
                  )}
                  {topic.documentationLinks.length > 0 && (
                    <div className="mt-5 border-t border-border pt-4">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                        {language === 'es' ? 'Fuentes para profundizar' : 'References to explore'}
                      </p>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2">
                        {topic.documentationLinks.slice(0, 2).map((link) => (
                          <li key={link.id}>
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs text-accent-strong underline-offset-4 hover:underline">
                              {t(link.label)} ↗
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Theory */}
            {topic.theory && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Lightbulb size={14} />
                    {t("Theory")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-text-secondary">{t(topic.theory)}</p>
                </CardContent>
              </Card>
            )}

            {/* Key Concepts */}
            {topic.concepts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>{t("Key Concepts")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.concepts.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono-tabular text-[10px] font-semibold text-accent-strong">
                          {i + 1}
                        </span>
                        {t(c)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Real Examples */}
            {topic.realExamples.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Code2 size={14} />
                    {t("Real-World Examples")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {topic.realExamples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <span className="mt-0.5 text-success">▸</span>
                        {t(ex)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Interview Questions */}
            {topic.interviewQuestions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <GraduationCap size={14} />
                    {t("Common Interview Questions")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.interviewQuestions.map((q, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 font-mono-tabular text-xs font-semibold text-text-muted">
                          Q{i + 1}
                        </span>
                        {t(q)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Mini Projects */}
            {topic.miniProjects.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Rocket size={14} />
                    {t("Mini Projects")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.miniProjects.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono-tabular text-[10px] font-semibold text-accent-strong">
                          {i + 1}
                        </span>
                        {t(p)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Practice Platforms */}
            {topic.practiceLinks.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Dumbbell size={14} />
                    {t("Practice")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.practiceLinks.map((link) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-accent-strong transition-colors hover:text-text-primary"
                        >
                          <Link2 size={13} className="shrink-0" />
                          {t(link.label)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Common Mistakes */}
            {topic.commonMistakes.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <AlertTriangle size={14} />
                    {t("Common Mistakes")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.commonMistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <span className="mt-0.5 text-warning">⚠</span>
                        {t(m)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Next Topics */}
            {topic.nextTopics.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <ArrowRightCircle size={14} />
                    {t("Next Topics")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {topic.nextTopics.map((nextId) => {
                      const nextTopic = topics.find((t) => t.id === nextId)
                      return (
                        <Link
                          key={nextId}
                          to={`/learning-tracker/${nextId}`}
                          className="rounded-full border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-text-primary"
                        >
                          {t(nextTopic?.title ?? nextId)}
                        </Link>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* No content state */}
            {!hasContent && (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
                <BookOpen size={28} className="text-text-muted" />
                <p className="text-sm font-medium text-text-secondary">{t("Content coming soon")}</p>
                <p className="max-w-xs text-xs text-text-muted">
                  {t("Theory, examples, and interview questions for this topic will be added progressively. Use the Notes tab to add your own study notes now.")}</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* COMMANDS TAB */}
        <TabsContent value="commands" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-1.5">
                <Terminal size={14} />
                {t("Useful Commands & Reference")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-lg border border-border bg-ink">
                <pre className="p-4 font-mono-tabular text-xs leading-relaxed text-text-secondary">
                  {topic.commands.map((command) => t(command)).join('\n')}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CHECKLIST TAB */}
        <TabsContent value="checklist" className="mt-4">
          <PracticeAssessment
            topic={topic}
            onPass={() => {
              if (topic.status !== 'completed') setTopicStatus.mutate({ id: topic.id, status: 'completed' })
            }}
          />
          <details className="mt-4 rounded-xl border border-border bg-surface px-4">
            <summary className="cursor-pointer py-4 text-sm font-medium text-text-secondary">{t("Completion Checklist")} · {checklistDone}/{checklistTotal}</summary>
            <div className="border-t border-border py-4">
              <Progress value={checklistPct} className="mb-4" />
              <ul className="space-y-3">
                {topic.checklist.map((item) => (
                  <li key={item.id}>
                    <Checkbox
                      id={item.id}
                      label={t(item.label)}
                      checked={item.done}
                      onCheckedChange={() => toggleChecklistItem.mutate({ topicId: topic.id, itemId: item.id, done: !item.done })}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </TabsContent>

        {/* QUIZ TAB */}
        <TabsContent value="quiz" className="mt-4">
          <div className="flex flex-col gap-4">
            {quizSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  'flex items-center gap-3 rounded-xl border p-4',
                  quizScore === topic.quiz.length
                    ? 'border-success/30 bg-success-soft text-success'
                    : 'border-warning/30 bg-warning-soft text-warning'
                )}
              >
                <Trophy size={18} />
                <div>
                  <p className="font-semibold">
                    {quizScore}/{topic.quiz.length} {t("correct")}{quizScore === topic.quiz.length && ' — Perfect score! 🎉'}
                  </p>
                  <p className="text-xs opacity-80">
                    {Math.round((quizScore / topic.quiz.length) * 100)}{t("% — review the explanations below")}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto"
                  onClick={() => { setQuizAnswers({}); setQuizSubmitted(false) }}
                >
                  {t("Retry")}</Button>
              </motion.div>
            )}

            {topic.quiz.map((q, qi) => {

              return (
                <Card key={q.id}>
                  <CardContent className="pt-5">
                    <p className="mb-3 font-medium text-text-primary">
                      <span className="mr-2 font-mono-tabular text-xs text-text-muted">Q{qi + 1}</span>
                      {t(q.question)}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        let variant: 'default' | 'correct' | 'wrong' | 'reveal' = 'default'
                        if (quizSubmitted) {
                          if (oi === q.correctIndex) variant = 'correct'
                          else if (oi === quizAnswers[q.id]) variant = 'wrong'
                        } else if (quizAnswers[q.id] === oi) {
                          variant = 'reveal'
                        }

                        return (
                          <button
                            key={oi}
                            disabled={quizSubmitted}
                            onClick={() => !quizSubmitted && setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                            className={cn(
                              'flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
                              variant === 'default' && 'border-border bg-surface-raised text-text-secondary hover:border-accent/50 hover:bg-accent-soft hover:text-text-primary',
                              variant === 'reveal' && 'border-accent bg-accent-soft text-text-primary',
                              variant === 'correct' && 'border-success/50 bg-success-soft text-success',
                              variant === 'wrong' && 'border-danger/50 bg-danger-soft text-danger line-through opacity-70',
                            )}
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono-tabular text-[10px] font-semibold">
                              {String.fromCharCode(65 + oi)}
                            </span>
                            {t(opt)}
                          </button>
                        )
                      })}
                    </div>

                    {quizSubmitted && q.explanation && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 rounded-lg border border-info/20 bg-info-soft px-3 py-2.5 text-xs text-info"
                      >
                        <span className="mr-1 font-semibold">{t("Explanation:")}</span>
                        {t(q.explanation)}
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              )
            })}

            {!quizSubmitted && topic.quiz.length > 0 && (
              <Button
                onClick={() => setQuizSubmitted(true)}
                disabled={Object.keys(quizAnswers).length < topic.quiz.length}
                className="w-fit"
              >
                {t("Submit Answers (")}{Object.keys(quizAnswers).length}/{topic.quiz.length} {t("answered)")}</Button>
            )}
          </div>
        </TabsContent>

        {/* RESOURCES TAB */}
        <TabsContent value="resources" className="mt-4">
          <section className="mb-5 space-y-3" aria-label="Aprendizaje gratuito por categoría">
            <h2 className="text-lg font-semibold text-text-primary">{t("Amplía lo que estás practicando")}</h2>
            <p className="text-sm text-text-muted">{t("Complementos de tu categoría. Los enlaces específicos del tema están debajo. Abrir un curso externo no marca esta lección como completada.")}</p>
            {extraResources.map((resource) => <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="block border-b border-border py-4 transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-white"><span className="text-[11px] uppercase tracking-wide text-text-muted">{t(resource.type)}</span><h3 className="mt-1 text-sm font-medium text-text-primary">{t(resource.title)} ↗</h3><p className="mt-1 text-xs leading-6 text-text-secondary">{t(resource.detail)}</p></a>)}
          </section>
          <div className="grid gap-4">
            {topic.documentationLinks.length > 0 && (
              <ResourceSection icon={BookOpen} title="Documentation" links={topic.documentationLinks} />
            )}
            {topic.videoLinks.length > 0 && (
              <ResourceSection icon={Video} title="Videos" links={topic.videoLinks} />
            )}
            {topic.courseLinks.length > 0 && (
              <ResourceSection icon={GraduationCap} title="Courses" links={topic.courseLinks} />
            )}
          </div>
        </TabsContent>

        {/* NOTES TAB */}
        <TabsContent value="notes" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("My Personal Notes")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t("Add your own notes, tips, gotchas, or anything you want to remember…")}
                className="min-h-[200px]"
              />
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-text-muted">{t('Guardado en tu cuenta.')}</p>
                <Button size="sm" onClick={handleSaveNotes} disabled={notesSaving}>
                  {t(notesSaving ? 'Saving…' : notesSaved ? 'Saved ✓' : 'Save Notes')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </TabsRoot>
    </motion.div>
  )
}

function ResourceSection({
  icon: Icon,
  title,
  links,
}: {
  icon: React.ComponentType<{ size?: number }>
  title: string
  links: { id: string; label: string; url: string }[]
}) {
  const { t } = useLocale()
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-1.5">
          <Icon size={14} />
          {t(title)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent-strong transition-colors hover:text-text-primary"
              >
                <Link2 size={13} className="shrink-0" />
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
