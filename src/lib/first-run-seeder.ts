/**
 * First-run seeder.
 *
 * When a user signs in for the first time their InsForge database is empty.
 * This hook detects that situation (topics count === 0) and bulk-inserts
 * the full roadmap seed data so they can start tracking immediately.
 *
 * It runs once per authenticated app session via a React Query mutation that
 * is fired inside the authenticated app shell.  Subsequent logins skip it
 * because the topics row-count will already be > 0.
 */
import { useEffect, useRef } from 'react'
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
  const qc        = useQueryClient()
  const ran       = useRef(false)

  useEffect(() => {
    if (!user || ran.current) return
    ran.current = true
    seed(user.id, qc)
  }, [user, qc])
}

async function seed(userId: string, qc: ReturnType<typeof useQueryClient>) {
  // Check whether the user already has topics.
  const { data } = await insforge.database
    .from('topics')
    .select('id')
    .eq('user_id', userId)
    .limit(1)

  if ((data?.length ?? 0) > 0) return  // Already seeded — nothing to do.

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
  for (let i = 0; i < topicRows.length; i += 20) {
    await insforge.database.from('topics').insert(topicRows.slice(i, i + 20))
  }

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
  await insforge.database.from('labs').insert(labRows)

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
  await insforge.database.from('projects').insert(projectRows)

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
  await insforge.database.from('certifications').insert(certRows)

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
  await insforge.database.from('resources').insert(resourceRows)

  // Invalidate all queries so the UI picks up the freshly seeded data.
  await qc.invalidateQueries({ queryKey: qk.topics(userId) })
  await qc.invalidateQueries({ queryKey: qk.labs(userId) })
  await qc.invalidateQueries({ queryKey: qk.projects(userId) })
  await qc.invalidateQueries({ queryKey: qk.certifications(userId) })
  await qc.invalidateQueries({ queryKey: qk.resources(userId) })
  await qc.invalidateQueries({ queryKey: qk.stats(userId) })
}
