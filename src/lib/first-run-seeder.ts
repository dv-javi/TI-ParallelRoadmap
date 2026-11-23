/**
 * Initializes each account's roadmap records idempotently. Missing catalog
 * rows are inserted on sign-in without changing existing progress or notes.
 */
import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { insforge } from '@/lib/insforge'
import { useAuth } from '@/lib/auth'
import { qk } from '@/lib/data-hooks'
import { TOPICS } from '@/data/topics'
import { LABS }   from '@/data/labs'
import { PROJECTS } from '@/data/projects'
import { CERTIFICATIONS } from '@/data/certifications'
import { RESOURCES } from '@/data/resources'

export function useFirstRunSeeder() {
  const { user } = useAuth()
  const userId = user?.id
  const qc        = useQueryClient()
  const [result, setResult] = useState<{ userId: string; status: 'pending' | 'ready' | 'error'; error?: string } | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (!userId) return
    let active = true
    setResult({ userId, status: 'pending' })
    const currentUserId = userId
    const pendingSeed = seedRuns.get(currentUserId) ?? seed(currentUserId, qc)
    seedRuns.set(currentUserId, pendingSeed)
    pendingSeed.then(() => {
      if (active) setResult({ userId: currentUserId, status: 'ready' })
    }).catch((error: unknown) => {
      seedRuns.delete(currentUserId)
      console.error('Could not initialize learning data.', error)
      if (active) setResult({ userId: currentUserId, status: 'error', error: 'Could not prepare your learning data.' })
    })
    return () => { active = false }
  }, [userId, qc, retryCount])

  return {
    isReady: !!user && result?.userId === user.id && result.status === 'ready',
    error: result?.userId === user?.id && result?.status === 'error' ? result.error : null,
    retry: () => setRetryCount((count) => count + 1),
  }
}

const seedRuns = new Map<string, Promise<void>>()

async function insertMissingRows(tableName: string, rows: Array<Record<string, unknown>>, userId: string) {
  const { data, error } = await insforge.database.from(tableName).select('id').eq('user_id', userId).limit(500)
  if (error) throw new Error(`Could not read ${tableName}: ${error.message}`)

  const existingIds = new Set((data ?? []).map((row) => String((row as { id: unknown }).id)))
  const missingRows = rows.filter((row) => !existingIds.has(String(row.id)))
  for (let i = 0; i < missingRows.length; i += 20) {
    const batch = missingRows.slice(i, i + 20)
    const { error: insertError } = await insforge.database.from(tableName).insert(batch)
    if (!insertError) continue

    // Another open tab may have initialized the same account concurrently.
    const { data: latest, error: verifyError } = await insforge.database.from(tableName)
      .select('id').eq('user_id', userId).limit(500)
    const insertedIds = new Set((latest ?? []).map((row) => String((row as { id: unknown }).id)))
    if (verifyError || !batch.every((row) => insertedIds.has(String(row.id)))) {
      throw new Error(`Could not initialize ${tableName}: ${verifyError?.message ?? insertError.message}`)
    }
  }
}

async function seed(userId: string, qc: ReturnType<typeof useQueryClient>) {
  const now = new Date().toISOString()

  // Educational content (overview, theory, concepts, resources, etc.) lives
  // statically in the frontend (src/data/topic-details*.ts) and is never
  // written to InsForge. Only progress-relevant columns are seeded here,
  // plus a checklist skeleton (id + done:false) so per-user completion can
  // be tracked against the frontend-authored checklist items.
  const topicRows = TOPICS.map((t) => ({
    id:                   t.id,
    user_id:              userId,
    title:                t.title,
    category:             t.category,
    difficulty:           t.difficulty,
    priority:             t.priority,
    estimated_hours:      t.estimatedHours,
    real_hours:           0,
    status:               'not-started',
    started_at:           null,
    completed_at:         null,
    notes:                '',
    checklist:            (t.checklist ?? []).map((c) => ({ id: c.id, done: false })),
    related_topic_ids:    [],
    related_project_ids:  [],
    related_cert_ids:     [],
    created_at:           now,
    updated_at:           now,
  }))

  // InsForge insert batches to avoid oversized payloads
  await insertMissingRows('topics', topicRows, userId)

  // ── Labs ─────────────────────────────────────────────────────────────────
  const labRows = LABS.map((l) => ({
    id:              l.id,
    user_id:         userId,
    name:            l.name,
    technology:      l.technology,
    difficulty:      l.difficulty,
    estimated_hours: l.estimatedHours,
    status:          'not-started',
    completed_at:    null,
    notes:           '',
    project_id:      l.projectId,
    created_at:      now,
    updated_at:      now,
  }))
  await insertMissingRows('labs', labRows, userId)

  // ── Projects ─────────────────────────────────────────────────────────────
  const projectRows = PROJECTS.map((p) => ({
    id:           p.id,
    user_id:      userId,
    name:         p.name,
    description:  p.description,
    github_url:   p.githubUrl,
    technologies: p.technologies,
    difficulty:   p.difficulty,
    hours:        0,
    status:       'not-started',
    notes:        '',
    topic_ids:    p.topicIds,
    created_at:   now,
    updated_at:   now,
  }))
  await insertMissingRows('projects', projectRows, userId)

  // ── Certifications ────────────────────────────────────────────────────────
  const certRows = CERTIFICATIONS.map((c) => ({
    id:                     c.id,
    user_id:                userId,
    name:                   c.name,
    provider:               c.provider,
    status:                 'not-started',
    progress:               0,
    estimated_study_hours:  c.estimatedStudyHours,
    target_date:            null,
    notes:                  '',
    topic_ids:              c.topicIds,
    created_at:             now,
    updated_at:             now,
  }))
  await insertMissingRows('certifications', certRows, userId)

  // ── Resources ─────────────────────────────────────────────────────────────
  const resourceRows = RESOURCES.map((r) => ({
    id:         r.id,
    user_id:    userId,
    title:      r.title,
    url:        r.url,
    category:   r.category,
    topic_id:   null,
    tags:       r.tags,
    favorited:  false,
    completed:  false,
    notes:      '',
    created_at: now,
    updated_at: now,
  }))
  await insertMissingRows('resources', resourceRows, userId)

  // Invalidate all queries so the UI picks up the freshly seeded data.
  await qc.invalidateQueries({ queryKey: qk.topics(userId) })
  await qc.invalidateQueries({ queryKey: qk.labs(userId) })
  await qc.invalidateQueries({ queryKey: qk.projects(userId) })
  await qc.invalidateQueries({ queryKey: qk.certifications(userId) })
  await qc.invalidateQueries({ queryKey: qk.resources(userId) })
  await qc.invalidateQueries({ queryKey: qk.stats(userId) })
}
