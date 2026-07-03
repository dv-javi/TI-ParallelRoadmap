import type { Topic, TopicSeed } from '@/types'

/**
 * Turns a lightweight seed (id/title/category/difficulty/priority/hours/status)
 * into a fully-typed Topic. Detail-page content (theory, quiz, examples...) is
 * authored progressively per-topic — see TOPIC_DETAILS in topics.details.ts.
 * Topics without authored detail content still render a clean "not yet
 * documented" state on their detail page rather than breaking anything.
 */
export function createTopic(seed: TopicSeed): Topic {
  return {
    status: 'not-started',
    startedAt: null,
    completedAt: null,
    notes: '',
    labId: null,
    relatedProjectId: null,
    overview: '',
    concepts: [],
    theory: '',
    realExamples: [],
    interviewQuestions: [],
    commands: [],
    documentationLinks: [],
    videoLinks: [],
    courseLinks: [],
    checklist: [],
    quiz: [],
    practiceLinks: [],
    miniProjects: [],
    commonMistakes: [],
    nextTopics: [],
    ...seed,
  }
}
