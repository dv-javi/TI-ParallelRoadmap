/**
 * Maps PostgreSQL snake_case rows ↔ frontend camelCase types.
 * InsForge/PostgREST returns column names as defined in the schema.
 */
import type {
  Topic,
  Lab,
  Project,
  Certification,
  JobApplication,
  Note,
  ResourceItem,
} from '@/types'
import { TOPICS_BY_ID } from '@/data/topics'

function str(v: unknown): string {
  return v == null ? '' : String(v)
}

function num(v: unknown, fallback = 0): number {
  const n = Number(v)
  return Number.isFinite(n) ? n : fallback
}

function arr<T = string>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : []
}

function nullableStr(v: unknown): string | null {
  return v == null || v === '' ? null : String(v)
}

// ─── Topics ───────────────────────────────────────────────────────────────────

/**
 * Educational content (overview, concepts, theory, resources, mini projects,
 * common mistakes, next topics, etc.) is authored statically in the frontend
 * — see src/data/topic-details*.ts — and is NOT stored in InsForge. InsForge
 * remains the source of truth only for progress: status, dates, notes, and
 * per-user checklist completion. mapTopic merges the two: static content as
 * the base, live DB row for everything progress-related.
 */
export function mapTopic(row: Record<string, unknown>): Topic {
  const relatedProjectIds = arr<string>(row.related_project_ids ?? row.relatedProjectIds)
  const id = str(row.id)
  const staticContent = TOPICS_BY_ID[id]

  // Merge per-user checklist completion (from DB) onto the static checklist
  // definition (labels/ids authored in the frontend).
  const dbChecklist = arr<{ id: string; done?: boolean }>(row.checklist)
  const doneById = new Map(dbChecklist.map((c) => [c.id, !!c.done]))
  const checklist = (staticContent?.checklist ?? []).map((item) => ({
    ...item,
    done: doneById.get(item.id) ?? item.done,
  }))

  return {
    id,
    title: str(row.title),
    category: row.category as Topic['category'],
    difficulty: row.difficulty as Topic['difficulty'],
    priority: row.priority as Topic['priority'],
    estimatedHours: num(row.estimated_hours ?? row.estimatedHours, 1),
    status: row.status as Topic['status'],
    startedAt: nullableStr(row.started_at ?? row.startedAt),
    completedAt: nullableStr(row.completed_at ?? row.completedAt),
    notes: str(row.notes),
    labId: nullableStr(row.lab_id ?? row.labId),
    relatedProjectId: relatedProjectIds[0] ?? null,
    // Static, frontend-authored educational content:
    overview: staticContent?.overview ?? str(row.overview),
    concepts: staticContent?.concepts ?? arr(row.concepts),
    theory: staticContent?.theory ?? str(row.theory),
    realExamples: staticContent?.realExamples ?? arr(row.real_examples ?? row.realExamples),
    interviewQuestions: staticContent?.interviewQuestions ?? arr(row.interview_questions ?? row.interviewQuestions),
    commands: staticContent?.commands ?? arr(row.commands),
    documentationLinks: staticContent?.documentationLinks ?? arr(row.documentation_links ?? row.documentationLinks),
    videoLinks: staticContent?.videoLinks ?? arr(row.video_links ?? row.videoLinks),
    courseLinks: staticContent?.courseLinks ?? arr(row.course_links ?? row.courseLinks),
    quiz: staticContent?.quiz ?? arr(row.quiz),
    practiceLinks: staticContent?.practiceLinks ?? [],
    miniProjects: staticContent?.miniProjects ?? [],
    commonMistakes: staticContent?.commonMistakes ?? [],
    nextTopics: staticContent?.nextTopics ?? [],
    // Progress field: per-user checklist completion merged onto static items.
    checklist,
  }
}

// ─── Labs ─────────────────────────────────────────────────────────────────────

export function mapLab(row: Record<string, unknown>): Lab {
  return {
    id: str(row.id),
    name: str(row.name),
    technology: str(row.technology),
    difficulty: row.difficulty as Lab['difficulty'],
    estimatedHours: num(row.estimated_hours ?? row.estimatedHours, 1),
    notes: str(row.notes),
    projectId: nullableStr(row.project_id ?? row.projectId),
    status: row.status as Lab['status'],
  }
}

export function toLabRow(lab: Partial<Lab> & { status?: string }): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  if (lab.name !== undefined) row.name = lab.name
  if (lab.technology !== undefined) row.technology = lab.technology
  if (lab.difficulty !== undefined) row.difficulty = lab.difficulty
  if (lab.estimatedHours !== undefined) row.estimated_hours = lab.estimatedHours
  if (lab.notes !== undefined) row.notes = lab.notes
  if (lab.projectId !== undefined) row.project_id = lab.projectId
  if (lab.status !== undefined) row.status = lab.status
  return row
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export function mapProject(row: Record<string, unknown>): Project {
  return {
    id: str(row.id),
    name: str(row.name),
    description: str(row.description),
    githubUrl: nullableStr(row.github_url ?? row.githubUrl),
    technologies: arr(row.technologies),
    difficulty: row.difficulty as Project['difficulty'],
    hours: num(row.hours),
    notes: str(row.notes),
    status: row.status as Project['status'],
    topicIds: arr(row.topic_ids ?? row.topicIds),
  }
}

export function toProjectRow(project: Partial<Project> & { status?: string }): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  if (project.name !== undefined) row.name = project.name
  if (project.description !== undefined) row.description = project.description
  if (project.githubUrl !== undefined) row.github_url = project.githubUrl
  if (project.technologies !== undefined) row.technologies = project.technologies
  if (project.difficulty !== undefined) row.difficulty = project.difficulty
  if (project.hours !== undefined) row.hours = project.hours
  if (project.notes !== undefined) row.notes = project.notes
  if (project.status !== undefined) row.status = project.status
  if (project.topicIds !== undefined) row.topic_ids = project.topicIds
  return row
}

// ─── Certifications ───────────────────────────────────────────────────────────

export function mapCertification(row: Record<string, unknown>): Certification {
  return {
    id: str(row.id),
    name: str(row.name),
    provider: str(row.provider),
    status: row.status as Certification['status'],
    progress: num(row.progress),
    topicIds: arr(row.topic_ids ?? row.topicIds),
    estimatedStudyHours: num(row.estimated_study_hours ?? row.estimatedStudyHours),
    targetDate: nullableStr(row.target_date ?? row.targetDate),
    resources: arr(row.resources),
    practiceExams: arr(row.practice_exams ?? row.practiceExams),
    notes: str(row.notes),
  }
}

export function toCertificationRow(patch: Partial<Certification>): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  if (patch.name !== undefined) row.name = patch.name
  if (patch.provider !== undefined) row.provider = patch.provider
  if (patch.status !== undefined) row.status = patch.status
  if (patch.progress !== undefined) row.progress = patch.progress
  if (patch.topicIds !== undefined) row.topic_ids = patch.topicIds
  if (patch.estimatedStudyHours !== undefined) row.estimated_study_hours = patch.estimatedStudyHours
  if (patch.targetDate !== undefined) row.target_date = patch.targetDate
  if (patch.notes !== undefined) row.notes = patch.notes
  return row
}

// ─── Job Applications ───────────────────────────────────────────────────────────

export function mapJobApplication(row: Record<string, unknown>): JobApplication {
  return {
    id: str(row.id),
    company: str(row.company),
    position: str(row.position),
    salary: nullableStr(row.salary),
    country: str(row.country),
    workMode: (row.work_mode ?? row.workMode ?? 'remote') as JobApplication['workMode'],
    status: row.status as JobApplication['status'],
    applicationDate: nullableStr(row.application_date ?? row.applicationDate),
    interviewDate: nullableStr(row.interview_date ?? row.interviewDate),
    followUpDate: nullableStr(row.follow_up_date ?? row.followUpDate),
    notes: str(row.notes),
    interviewNotes: str(row.interview_notes ?? row.interviewNotes),
    link: nullableStr(row.link),
    linkedinUrl: nullableStr(row.linkedin_url ?? row.linkedinUrl),
    cvVersion: nullableStr(row.cv_version ?? row.cvVersion),
  }
}

export function toJobRow(job: Partial<JobApplication>): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  if (job.company !== undefined) row.company = job.company
  if (job.position !== undefined) row.position = job.position
  if (job.salary !== undefined) row.salary = job.salary
  if (job.country !== undefined) row.country = job.country
  if (job.workMode !== undefined) row.work_mode = job.workMode
  if (job.status !== undefined) row.status = job.status
  if (job.applicationDate !== undefined) row.application_date = job.applicationDate
  if (job.interviewDate !== undefined) row.interview_date = job.interviewDate
  if (job.followUpDate !== undefined) row.follow_up_date = job.followUpDate
  if (job.notes !== undefined) row.notes = job.notes
  if (job.interviewNotes !== undefined) row.interview_notes = job.interviewNotes
  if (job.link !== undefined) row.link = job.link
  if (job.linkedinUrl !== undefined) row.linkedin_url = job.linkedinUrl
  if (job.cvVersion !== undefined) row.cv_version = job.cvVersion
  return row
}

// ─── Notes ────────────────────────────────────────────────────────────────────

export function mapNote(row: Record<string, unknown>): Note {
  return {
    id: str(row.id),
    title: str(row.title),
    content: str(row.content),
    tags: arr(row.tags),
    pinned: Boolean(row.pinned),
    createdAt: str(row.created_at ?? row.createdAt),
    updatedAt: str(row.updated_at ?? row.updatedAt),
  }
}

// ─── Resources ──────────────────────────────────────────────────────────────────

export function mapResource(row: Record<string, unknown>): ResourceItem {
  return {
    id: str(row.id),
    title: str(row.title),
    url: str(row.url),
    category: row.category as ResourceItem['category'],
    favorited: Boolean(row.favorited),
    completed: Boolean(row.completed),
    notes: str(row.notes),
    tags: arr(row.tags),
  }
}

export function toResourceRow(patch: Partial<ResourceItem>): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  if (patch.title !== undefined) row.title = patch.title
  if (patch.url !== undefined) row.url = patch.url
  if (patch.category !== undefined) row.category = patch.category
  if (patch.favorited !== undefined) row.favorited = patch.favorited
  if (patch.completed !== undefined) row.completed = patch.completed
  if (patch.notes !== undefined) row.notes = patch.notes
  if (patch.tags !== undefined) row.tags = patch.tags
  return row
}

// ─── Backup import (Settings export/import) ───────────────────────────────────

/** Converts a frontend backup record to a DB row for upsert. */
export function toTopicDbRow(t: Record<string, unknown>, userId: string, now: string) {
  return {
    id: t.id,
    user_id: userId,
    title: t.title,
    category: t.category,
    difficulty: t.difficulty,
    priority: t.priority,
    estimated_hours: t.estimatedHours ?? t.estimated_hours ?? 1,
    real_hours: t.realHours ?? t.real_hours ?? 0,
    status: t.status ?? 'not-started',
    started_at: t.startedAt ?? t.started_at ?? null,
    completed_at: t.completedAt ?? t.completed_at ?? null,
    notes: t.notes ?? '',
    overview: t.overview ?? '',
    theory: t.theory ?? '',
    concepts: t.concepts ?? [],
    commands: t.commands ?? [],
    real_examples: t.realExamples ?? t.real_examples ?? [],
    interview_questions: t.interviewQuestions ?? t.interview_questions ?? [],
    best_practices: t.bestPractices ?? t.best_practices ?? [],
    common_mistakes: t.commonMistakes ?? t.common_mistakes ?? [],
    checklist: t.checklist ?? [],
    quiz: t.quiz ?? [],
    related_topic_ids: t.relatedTopicIds ?? t.related_topic_ids ?? [],
    related_project_ids: t.relatedProjectIds ?? t.related_project_ids ?? [],
    related_cert_ids: t.relatedCertIds ?? t.related_cert_ids ?? [],
    updated_at: now,
  }
}

export function toNoteDbRow(n: Record<string, unknown>, userId: string, now: string) {
  return {
    id: n.id,
    user_id: userId,
    title: n.title ?? '',
    content: n.content ?? '',
    tags: n.tags ?? [],
    pinned: n.pinned ?? false,
    created_at: n.createdAt ?? n.created_at ?? now,
    updated_at: now,
  }
}

export function toLabDbRow(l: Record<string, unknown>, userId: string, now: string) {
  return { ...toLabRow(mapLab(l)), id: l.id, user_id: userId, updated_at: now }
}

export function toProjectDbRow(p: Record<string, unknown>, userId: string, now: string) {
  return { ...toProjectRow(mapProject(p)), id: p.id, user_id: userId, updated_at: now }
}

export function toCertDbRow(c: Record<string, unknown>, userId: string, now: string) {
  return { ...toCertificationRow(mapCertification(c)), id: c.id, user_id: userId, updated_at: now }
}
