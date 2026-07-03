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

export function TopicDetail() {
  const { topicId } = useParams()
  const { data: topics = [] } = useTopics()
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

  if (!topic) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <p className="text-text-muted">Topic not found.</p>
        <Link to="/learning-tracker">
          <Button variant="secondary">← Back to Tracker</Button>
        </Link>
      </div>
    )
  }

  const checklistTotal = topic.checklist.length
  const checklistDone = topic.checklist.filter((c) => c.done).length
  const checklistPct = checklistTotal ? Math.round((checklistDone / checklistTotal) * 100) : 0

  const hasContent =
    topic.overview || topic.concepts.length > 0 || topic.theory || topic.commands.length > 0 ||
    topic.miniProjects.length > 0 || topic.commonMistakes.length > 0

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
      {/* Back nav */}
      <Link
        to="/learning-tracker"
        className="inline-flex w-fit items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <ArrowLeft size={14} />
        Learning Tracker
      </Link>

      {/* Topic hero */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6">
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={topic.category} />
            <DifficultyBadge difficulty={topic.difficulty} />
            <PriorityBadge priority={topic.priority} />
            <StatusBadge status={topic.status} />
          </div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">{topic.title}</h1>
          {topic.overview && (
            <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">{topic.overview}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {topic.estimatedHours}h estimated
            </span>
            {topic.startedAt && <span>Started {topic.startedAt}</span>}
            {topic.completedAt && <span className="text-success">✓ Completed {topic.completedAt}</span>}
          </div>
        </div>

        {/* Checklist progress + action */}
        <div className="flex flex-col items-end gap-3">
          {checklistTotal > 0 && (
            <div className="min-w-[160px]">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-text-muted">Checklist</span>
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
                Completed
              </>
            ) : (
              <>
                <Circle size={15} />
                Mark Complete
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Content tabs */}
      <TabsRoot defaultValue="overview">
        <TabsList className="mb-0 flex-wrap">
          <TabsTrigger value="overview">
            <BookOpen size={13} />
            Overview
          </TabsTrigger>
          {topic.commands.length > 0 && (
            <TabsTrigger value="commands">
              <Terminal size={13} />
              Commands
            </TabsTrigger>
          )}
          {topic.checklist.length > 0 && (
            <TabsTrigger value="checklist">
              <ClipboardList size={13} />
              Checklist
            </TabsTrigger>
          )}
          {topic.quiz.length > 0 && (
            <TabsTrigger value="quiz">
              <HelpCircle size={13} />
              Quiz
            </TabsTrigger>
          )}
          {(topic.documentationLinks.length > 0 || topic.videoLinks.length > 0 || topic.courseLinks.length > 0) && (
            <TabsTrigger value="resources">
              <Link2 size={13} />
              Resources
            </TabsTrigger>
          )}
          <TabsTrigger value="notes">
            <ClipboardList size={13} />
            My Notes
          </TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-4">
            {/* Theory */}
            {topic.theory && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    <Lightbulb size={14} />
                    Theory
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-text-secondary">{topic.theory}</p>
                </CardContent>
              </Card>
            )}

            {/* Key Concepts */}
            {topic.concepts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Key Concepts</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.concepts.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono-tabular text-[10px] font-semibold text-accent-strong">
                          {i + 1}
                        </span>
                        {c}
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
                    Real-World Examples
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {topic.realExamples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <span className="mt-0.5 text-success">▸</span>
                        {ex}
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
                    Common Interview Questions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.interviewQuestions.map((q, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 font-mono-tabular text-xs font-semibold text-text-muted">
                          Q{i + 1}
                        </span>
                        {q}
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
                    Mini Projects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.miniProjects.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-accent-soft font-mono-tabular text-[10px] font-semibold text-accent-strong">
                          {i + 1}
                        </span>
                        {p}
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
                    Practice
                  </CardTitle>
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
                          {link.label}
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
                    Common Mistakes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {topic.commonMistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <span className="mt-0.5 text-warning">⚠</span>
                        {m}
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
                    Next Topics
                  </CardTitle>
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
                          {nextTopic?.title ?? nextId}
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
                <p className="text-sm font-medium text-text-secondary">Content coming soon</p>
                <p className="max-w-xs text-xs text-text-muted">
                  Theory, examples, and interview questions for this topic will be added progressively.
                  Use the Notes tab to add your own study notes now.
                </p>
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
                Useful Commands &amp; Reference
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-lg border border-border bg-ink">
                <pre className="p-4 font-mono-tabular text-xs leading-relaxed text-text-secondary">
                  {topic.commands.join('\n')}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CHECKLIST TAB */}
        <TabsContent value="checklist" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-1.5">
                  <ClipboardList size={14} />
                  Completion Checklist
                </CardTitle>
                <span className="font-mono-tabular text-sm font-semibold text-text-primary">
                  {checklistDone}/{checklistTotal} · {checklistPct}%
                </span>
              </div>
              <Progress value={checklistPct} className="mt-2" />
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {topic.checklist.map((item) => (
                  <li key={item.id}>
                    <Checkbox
                      id={item.id}
                      label={item.label}
                      checked={item.done}
                      onCheckedChange={() => toggleChecklistItem.mutate({ topicId: topic.id, itemId: item.id, done: !item.done })}
                    />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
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
                    {quizScore}/{topic.quiz.length} correct
                    {quizScore === topic.quiz.length && ' — Perfect score! 🎉'}
                  </p>
                  <p className="text-xs opacity-80">
                    {Math.round((quizScore / topic.quiz.length) * 100)}% — review the explanations below
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto"
                  onClick={() => { setQuizAnswers({}); setQuizSubmitted(false) }}
                >
                  Retry
                </Button>
              </motion.div>
            )}

            {topic.quiz.map((q, qi) => {

              return (
                <Card key={q.id}>
                  <CardContent className="pt-5">
                    <p className="mb-3 font-medium text-text-primary">
                      <span className="mr-2 font-mono-tabular text-xs text-text-muted">Q{qi + 1}</span>
                      {q.question}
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
                            {opt}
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
                        <span className="mr-1 font-semibold">Explanation:</span>
                        {q.explanation}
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
                Submit Answers ({Object.keys(quizAnswers).length}/{topic.quiz.length} answered)
              </Button>
            )}
          </div>
        </TabsContent>

        {/* RESOURCES TAB */}
        <TabsContent value="resources" className="mt-4">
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
              <CardTitle>My Personal Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add your own notes, tips, gotchas, or anything you want to remember…"
                className="min-h-[200px]"
              />
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-text-muted">Notes sync to your InsForge account.</p>
                <Button size="sm" onClick={handleSaveNotes} disabled={notesSaving}>
                  {notesSaving ? 'Saving…' : notesSaved ? 'Saved ✓' : 'Save Notes'}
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
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-1.5">
          <Icon size={14} />
          {title}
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
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
