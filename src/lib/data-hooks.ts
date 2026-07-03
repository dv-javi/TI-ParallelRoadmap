/**
 * InsForge data hooks — the single source of truth for all application data.
 *
 * All server state lives in InsForge (PostgreSQL + RLS). React Query caches
 * responses locally for performance; Zustand is NOT used for business data.
 *
 * Pattern:
 *   useTopics()          → { data, isLoading, error }
 *   useUpdateTopic()     → { mutate, isPending }
 *
 * The user_id is read from useAuth() inside each hook so callers never
 * need to thread it through manually.
 */
import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { insforge } from '@/lib/insforge'
import { useAuth } from '@/lib/auth'
import {
  mapTopic,
  mapLab,
  mapProject,
  mapCertification,
  mapJobApplication,
  mapNote,
  mapResource,
  toLabRow,
  toProjectRow,
  toCertificationRow,
  toJobRow,
  toResourceRow,
} from '@/lib/db-mapper'
import type { Lab, Project, Certification, JobApplication, Note, ResourceItem } from '@/types'

// ─── Query key factory ────────────────────────────────────────────────────────
export const qk = {
  topics:       (uid: string) => ['topics',       uid] as const,
  topic:        (uid: string, id: string) => ['topic', uid, id] as const,
  labs:         (uid: string) => ['labs',         uid] as const,
  projects:     (uid: string) => ['projects',     uid] as const,
  certifications:(uid: string)=> ['certifications',uid] as const,
  jobs:         (uid: string) => ['jobs',         uid] as const,
  notes:        (uid: string) => ['notes',        uid] as const,
  resources:    (uid: string) => ['resources',    uid] as const,
  stats:        (uid: string) => ['stats',        uid] as const,
  pomodoro:     (uid: string) => ['pomodoro',     uid] as const,
  xpLog:        (uid: string) => ['xp_log',       uid] as const,
  achievements: (uid: string) => ['achievements', uid] as const,
}

// ─── Generic helpers ──────────────────────────────────────────────────────────

function useUid() {
  const { user } = useAuth()
  return user?.id ?? ''
}

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

// ─── Topics ───────────────────────────────────────────────────────────────────

export function useTopics() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.topics(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('topics')
        .select()
        .eq('user_id', userId)
        .order('created_at', { ascending: true })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapTopic(row as Record<string, unknown>))
    },
  })
}

export function useTopic(id: string) {
  const userId = useUid()
  return useQuery({
    queryKey: qk.topic(userId, id),
    enabled: !!userId && !!id,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('topics')
        .select()
        .eq('user_id', userId)
        .eq('id', id)
        .maybeSingle()
      if (error) throw new Error(error.message)
      return data ? mapTopic(data as Record<string, unknown>) : null
    },
  })
}

export function useSetTopicStatus() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const updates: Record<string, unknown> = {
        status,
        updated_at: new Date().toISOString(),
      }
      if (status === 'in-progress') {
        // Set started_at only when transitioning for the first time
        const { data } = await insforge.database
          .from('topics').select('started_at').eq('id', id).maybeSingle()
        if (!( data as any)?.started_at) updates.started_at = todayISO()
      }
      if (status === 'completed') {
        updates.completed_at = todayISO()
        // Log XP and activity
        await insforge.database.rpc('log_xp', {
          p_user_id:   userId,
          p_xp:        20,
          p_reason:    'topic_completed',
          p_entity_id: id,
        })
      }
      if (status === 'not-started') {
        updates.completed_at = null
      }

      const { error } = await insforge.database
        .from('topics').update(updates).eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.topics(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
      qc.invalidateQueries({ queryKey: qk.xpLog(userId) })
    },
  })
}

export function useUpdateTopicNotes() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, notes }: { id: string; notes: string }) => {
      const { error } = await insforge.database
        .from('topics')
        .update({ notes, updated_at: new Date().toISOString() })
        .eq('id', id)
        .eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: (_d, { id }) => {
      qc.invalidateQueries({ queryKey: qk.topic(userId, id) })
      qc.invalidateQueries({ queryKey: qk.topics(userId) })
    },
  })
}

export function useToggleChecklistItem() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ topicId, itemId, done }: { topicId: string; itemId: string; done: boolean }) => {
      // Fetch current checklist, toggle the item, write back
      const { data, error: fetchErr } = await insforge.database
        .from('topics').select('checklist').eq('id', topicId).maybeSingle()
      if (fetchErr) throw new Error(fetchErr.message)
      const checklist = ((data as any)?.checklist ?? []) as Array<{ id: string; done: boolean; [k: string]: unknown }>
      const found = checklist.some((c) => c.id === itemId)
      const updated = found
        ? checklist.map((c) => (c.id === itemId ? { ...c, done } : c))
        : [...checklist, { id: itemId, done }]
      const { error } = await insforge.database
        .from('topics')
        .update({ checklist: updated, updated_at: new Date().toISOString() })
        .eq('id', topicId)
        .eq('user_id', userId)
      if (error) throw new Error(error.message)
      // Log activity
      await insforge.database.rpc('upsert_activity_log', { p_user_id: userId })
    },
    onSuccess: (_d, { topicId }) => {
      qc.invalidateQueries({ queryKey: qk.topic(userId, topicId) })
      qc.invalidateQueries({ queryKey: qk.topics(userId) })
    },
  })
}

// ─── Labs ─────────────────────────────────────────────────────────────────────

export function useLabs() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.labs(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('labs').select().eq('user_id', userId).order('created_at', { ascending: true })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapLab(row as Record<string, unknown>))
    },
  })
}

export function useAddLab() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (lab: Omit<Lab, 'id'>) => {
      const { error } = await insforge.database.from('labs').insert([{
        ...toLabRow({ ...lab, status: lab.status }),
        id: `lab-${uid()}`,
        user_id: userId,
      }]).select()
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.labs(userId) }),
  })
}

export function useUpdateLab() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<Lab> & { id: string }) => {
      const { error } = await insforge.database
        .from('labs').update({ ...toLabRow(patch), updated_at: new Date().toISOString() })
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.labs(userId) }),
  })
}

export function useDeleteLab() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await insforge.database
        .from('labs').delete().eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.labs(userId) }),
  })
}

export function useSetLabStatus() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const updates: Record<string, unknown> = { status, updated_at: new Date().toISOString() }
      if (status === 'completed') {
        updates.completed_at = todayISO()
        await insforge.database.rpc('log_xp', { p_user_id: userId, p_xp: 35, p_reason: 'lab_completed', p_entity_id: id })
      }
      const { error } = await insforge.database
        .from('labs').update(updates).eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.labs(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
    },
  })
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export function useProjects() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.projects(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('projects').select().eq('user_id', userId).order('created_at', { ascending: true })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapProject(row as Record<string, unknown>))
    },
  })
}

export function useAddProject() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (project: Omit<Project, 'id'>) => {
      const { error } = await insforge.database.from('projects').insert([{
        ...toProjectRow({ ...project, status: project.status }),
        id: `proj-${uid()}`,
        user_id: userId,
      }]).select()
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.projects(userId) }),
  })
}

export function useUpdateProject() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<Project> & { id: string }) => {
      const { error } = await insforge.database
        .from('projects').update({ ...toProjectRow(patch), updated_at: new Date().toISOString() })
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.projects(userId) }),
  })
}

export function useDeleteProject() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await insforge.database
        .from('projects').delete().eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.projects(userId) }),
  })
}

export function useSetProjectStatus() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const updates: Record<string, unknown> = { status, updated_at: new Date().toISOString() }
      if (status === 'completed') {
        await insforge.database.rpc('log_xp', { p_user_id: userId, p_xp: 80, p_reason: 'project_completed', p_entity_id: id })
      }
      const { error } = await insforge.database
        .from('projects').update(updates).eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.projects(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
    },
  })
}

// ─── Certifications ───────────────────────────────────────────────────────────

export function useCertifications() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.certifications(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('certifications').select().eq('user_id', userId)
        .order('created_at', { ascending: true })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapCertification(row as Record<string, unknown>))
    },
  })
}

export function useUpdateCertification() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<Certification> & { id: string }) => {
      if (patch.status === 'passed') {
        await insforge.database.rpc('log_xp', { p_user_id: userId, p_xp: 250, p_reason: 'cert_passed', p_entity_id: id })
      }
      const { error } = await insforge.database
        .from('certifications').update({ ...toCertificationRow(patch), updated_at: new Date().toISOString() })
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.certifications(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
    },
  })
}

// ─── Job Applications ─────────────────────────────────────────────────────────

export function useJobApplications() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.jobs(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('job_applications').select().eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapJobApplication(row as Record<string, unknown>))
    },
  })
}

export function useAddJobApplication() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (job: Omit<JobApplication, 'id'>) => {
      const { error } = await insforge.database.from('job_applications').insert([{
        ...toJobRow(job),
        id: `job-${uid()}`,
        user_id: userId,
      }]).select()
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.jobs(userId) }),
  })
}

export function useUpdateJobApplication() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<JobApplication> & { id: string }) => {
      const { error } = await insforge.database
        .from('job_applications').update({ ...toJobRow(patch), updated_at: new Date().toISOString() })
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.jobs(userId) }),
  })
}

export function useDeleteJobApplication() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await insforge.database
        .from('job_applications').delete().eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.jobs(userId) }),
  })
}

// ─── Notes ────────────────────────────────────────────────────────────────────

export function useNotes() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.notes(userId),
    enabled: !!userId,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('notes').select().eq('user_id', userId).order('pinned', { ascending: false })
        .order('updated_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapNote(row as Record<string, unknown>))
    },
  })
}

export function useAddNote() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString()
      const { error } = await insforge.database.from('notes').insert([{
        id: `note-${uid()}`, user_id: userId,
        title: note.title, content: note.content,
        tags: note.tags, pinned: note.pinned,
        created_at: now, updated_at: now,
      }]).select()
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.notes(userId) }),
  })
}

export function useUpdateNote() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<Note> & { id: string }) => {
      const dbPatch: Record<string, unknown> = { updated_at: new Date().toISOString() }
      if (patch.title !== undefined) dbPatch.title = patch.title
      if (patch.content !== undefined) dbPatch.content = patch.content
      if (patch.tags !== undefined) dbPatch.tags = patch.tags
      if (patch.pinned !== undefined) dbPatch.pinned = patch.pinned
      const { error } = await insforge.database
        .from('notes').update(dbPatch)
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.notes(userId) }),
  })
}

export function useDeleteNote() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await insforge.database
        .from('notes').delete().eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.notes(userId) }),
  })
}

// ─── Resources ────────────────────────────────────────────────────────────────

export function useResources() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.resources(userId),
    enabled: !!userId,
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('resources').select().eq('user_id', userId).order('category')
      if (error) throw new Error(error.message)
      return (data ?? []).map((row) => mapResource(row as Record<string, unknown>))
    },
  })
}

export function useUpdateResource() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...patch }: Partial<ResourceItem> & { id: string }) => {
      const { error } = await insforge.database
        .from('resources').update({ ...toResourceRow(patch), updated_at: new Date().toISOString() })
        .eq('id', id).eq('user_id', userId)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.resources(userId) }),
  })
}

// ─── Pomodoro ─────────────────────────────────────────────────────────────────

export function usePomodoroSessions() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.pomodoro(userId),
    enabled: !!userId,
    staleTime: 10_000,
    queryFn: async () => {
      const { data, error } = await insforge.database
        .from('pomodoro_sessions').select().eq('user_id', userId)
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return (data ?? []) as unknown as Array<{ id: string; date: string; duration_minutes: number; topic_id: string | null }>
    },
  })
}

export function useLogPomodoroSession() {
  const userId = useUid()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ durationMinutes, topicId }: { durationMinutes: number; topicId: string | null }) => {
      const { error } = await insforge.database.from('pomodoro_sessions').insert([{
        id: uid(), user_id: userId, date: todayISO(),
        duration_minutes: durationMinutes, topic_id: topicId,
      }]).select()
      if (error) throw new Error(error.message)
      // Award XP: 1 per completed 25-min session
      await insforge.database.rpc('log_xp', {
        p_user_id: userId, p_xp: 1, p_reason: 'pomodoro', p_entity_id: null,
      })
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.pomodoro(userId) })
      qc.invalidateQueries({ queryKey: qk.stats(userId) })
    },
  })
}

// ─── Dashboard stats (server-computed) ────────────────────────────────────────

export function useUserStats() {
  const userId = useUid()
  return useQuery({
    queryKey: qk.stats(userId),
    enabled: !!userId,
    staleTime: 15_000,
    queryFn: async () => {
      const { data, error } = await insforge.database.rpc('get_user_stats', { p_user_id: userId })
      if (error) throw new Error(error.message)
      return data as {
        topics_completed: number; topics_total: number
        labs_completed: number; labs_total: number
        projects_completed: number; projects_total: number
        certs_obtained: number; certs_total: number
        pomodoro_minutes_total: number; pomodoro_minutes_this_month: number
        hours_studied_this_month: number
        applications_this_month: number
        total_xp: number
        current_streak: number; longest_streak: number
      }
    },
  })
}
