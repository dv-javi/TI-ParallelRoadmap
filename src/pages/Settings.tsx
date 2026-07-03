import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Upload, RotateCcw, CheckCircle2, AlertTriangle, Database, Info, Shield, Keyboard, LogOut } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/lib/auth'
import { insforge } from '@/lib/insforge'
import { useUserStats, useTopics, useLabs, useProjects, useCertifications, useNotes, useResources, useJobApplications, usePomodoroSessions } from '@/lib/data-hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DialogRoot, DialogContent } from '@/components/ui/dialog'
import { ROADMAP_META } from '@/data/roadmap-meta'
import {
  toTopicDbRow,
  toLabDbRow,
  toProjectDbRow,
  toCertDbRow,
  toNoteDbRow,
} from '@/lib/db-mapper'

const SHORTCUTS = [
  { key: '⌘K', desc: 'Open command palette / global search' },
  { key: 'G D', desc: 'Dashboard' }, { key: 'G L', desc: 'Learning Tracker' },
  { key: 'G A', desc: 'Labs' },      { key: 'G P', desc: 'Projects' },
  { key: 'G C', desc: 'Certifications' }, { key: 'G N', desc: 'Planner' },
  { key: 'G J', desc: 'Job Tracker' }, { key: 'G R', desc: 'Resources' },
  { key: 'G T', desc: 'Notes' },      { key: 'G S', desc: 'Settings' },
]

function useToast() {
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null)
  const show = (msg: string, ok = true) => { setToast({ msg, ok }); setTimeout(() => setToast(null), 3500) }
  return { toast, show }
}

export function Settings() {
  const { user, signOut } = useAuth()
  const qc = useQueryClient()
  const userId = user?.id ?? ''
  const { data: stats } = useUserStats()
  const { data: topics = [] } = useTopics()
  const { data: labs = [] } = useLabs()
  const { data: projects = [] } = useProjects()
  const { data: certifications = [] } = useCertifications()
  const { data: notes = [] } = useNotes()
  const { data: resources = [] } = useResources()
  const { data: jobs = [] } = useJobApplications()
  const { data: sessions = [] } = usePomodoroSessions()

  const fileRef  = useRef<HTMLInputElement>(null)
  const [resetOpen, setResetOpen] = useState(false)
  const { toast, show } = useToast()

  // ── Export ─────────────────────────────────────────────────────────────────
  const handleExport = () => {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      topics, labs, projects, certifications, notes, resources, jobs, sessions,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `it-career-roadmap-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    show('Backup downloaded!')
  }

  // ── Import ─────────────────────────────────────────────────────────────────
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string)
        if (!parsed?.topics) { show('Invalid backup file.', false); return }

        // Upsert each entity back into InsForge
        const now = new Date().toISOString()
        if (parsed.topics?.length) {
          const rows = parsed.topics.map((t: Record<string, unknown>) => toTopicDbRow(t, userId, now))
          for (let i = 0; i < rows.length; i += 20)
            await insforge.database.from('topics').upsert(rows.slice(i, i + 20))
        }
        if (parsed.labs?.length)
          await insforge.database.from('labs').upsert(parsed.labs.map((l: Record<string, unknown>) => toLabDbRow(l, userId, now)))
        if (parsed.projects?.length)
          await insforge.database.from('projects').upsert(parsed.projects.map((p: Record<string, unknown>) => toProjectDbRow(p, userId, now)))
        if (parsed.certifications?.length)
          await insforge.database.from('certifications').upsert(parsed.certifications.map((c: Record<string, unknown>) => toCertDbRow(c, userId, now)))
        if (parsed.notes?.length)
          await insforge.database.from('notes').upsert(parsed.notes.map((n: Record<string, unknown>) => toNoteDbRow(n, userId, now)))

        await qc.invalidateQueries()
        show('Data imported successfully!')
      } catch {
        show('Import failed — invalid file.', false)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  // ── Reset ──────────────────────────────────────────────────────────────────
  const handleReset = async () => {
    if (!userId) return
    const now = new Date().toISOString()

    for (const topic of topics) {
      await insforge.database.from('topics').update({
        status: 'not-started',
        started_at: null,
        completed_at: null,
        notes: '',
        checklist: (topic.checklist ?? []).map((c) => ({ ...c, done: false })),
        updated_at: now,
      }).eq('id', topic.id).eq('user_id', userId)
    }

    await insforge.database.from('labs').update({ status: 'not-started', completed_at: null, notes: '', updated_at: now }).eq('user_id', userId)
    await insforge.database.from('projects').update({ status: 'not-started', notes: '', updated_at: now }).eq('user_id', userId)
    await insforge.database.from('certifications').update({ status: 'not-started', progress: 0, notes: '', updated_at: now }).eq('user_id', userId)
    await insforge.database.from('resources').update({ favorited: false, completed: false, notes: '', updated_at: now }).eq('user_id', userId)

    await insforge.database.from('job_applications').delete().eq('user_id', userId)
    await insforge.database.from('notes').delete().eq('user_id', userId)
    await insforge.database.from('pomodoro_sessions').delete().eq('user_id', userId)
    await insforge.database.from('activity_log').delete().eq('user_id', userId)
    await insforge.database.from('xp_log').delete().eq('user_id', userId)
    await insforge.database.from('achievements').delete().eq('user_id', userId)

    await qc.invalidateQueries()
    setResetOpen(false)
    show('Progress reset. Starting fresh! 🚀')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-3xl flex-col gap-5">

      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">Settings</h1>
        <p className="mt-1 text-sm text-text-secondary">Manage data, backups, and account.</p>
      </div>

      {toast && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${toast.ok ? 'border-success/30 bg-success-soft text-success' : 'border-danger/30 bg-danger-soft text-danger'}`}>
          {toast.ok ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
          {toast.msg}
        </motion.div>
      )}

      {/* Data summary */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-1.5"><Database size={14} />Data Summary (InsForge)</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Topics',         value: topics.length },
              { label: 'Labs',           value: labs.length },
              { label: 'Projects',       value: projects.length },
              { label: 'Certifications', value: certifications.length },
              { label: 'Notes',          value: notes.length },
              { label: 'Resources',      value: resources.length },
              { label: 'Job Apps',       value: jobs.length },
              { label: 'Sessions',       value: sessions.length },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-lg bg-surface-raised p-3 text-center">
                <p className="font-mono-tabular text-xl font-semibold text-text-primary">{value}</p>
                <p className="mt-0.5 text-xs text-text-muted">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-text-muted">
            All data stored in <span className="font-mono-tabular font-medium text-text-secondary">InsForge PostgreSQL</span> with row-level security.
            Each row is scoped to your user ID <code className="text-[10px]">{userId.slice(0, 16)}…</code>
          </p>
        </CardContent>
      </Card>

      {/* Backup & Restore */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-1.5"><Shield size={14} />Backup &amp; Restore</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm text-text-muted">Export all your data as JSON. Import to restore to any device or account.</p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleExport} className="gap-2"><Download size={15} />Export Backup</Button>
            <Button variant="secondary" onClick={() => fileRef.current?.click()} className="gap-2">
              <Upload size={15} />Import Backup
            </Button>
            <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          </div>
          <p className="text-xs text-text-muted">💡 Backups are cross-device — import on any device to restore your progress.</p>
        </CardContent>
      </Card>

      {/* Account */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-1.5"><Info size={14} />Account</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="space-y-1 text-sm text-text-muted">
            <p><span className="font-medium text-text-secondary">Email:</span> {(user as any)?.email ?? '—'}</p>
            <p><span className="font-medium text-text-secondary">User ID:</span> <code className="text-xs">{userId}</code></p>
            <p><span className="font-medium text-text-secondary">XP:</span> {stats?.total_xp ?? 0}</p>
            <p><span className="font-medium text-text-secondary">Current Streak:</span> {stats?.current_streak ?? 0} days</p>
          </div>
          <Button variant="secondary" onClick={signOut} className="w-fit gap-2">
            <LogOut size={14} />Sign Out
          </Button>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-danger/20">
        <CardHeader><CardTitle className="flex items-center gap-1.5 text-danger"><AlertTriangle size={14} />Danger Zone</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm text-text-muted">Reset all progress. Topic statuses, notes, sessions, and XP are erased. Topics and seed data remain.</p>
          <Button variant="destructive" onClick={() => setResetOpen(true)} className="w-fit gap-2">
            <RotateCcw size={14} />Reset All Progress
          </Button>
        </CardContent>
      </Card>

      {/* Keyboard shortcuts */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-1.5"><Keyboard size={14} />Keyboard Shortcuts</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {SHORTCUTS.map(({ key, desc }) => (
              <div key={key} className="flex items-center justify-between rounded-lg bg-surface-raised px-3 py-2">
                <span className="text-xs text-text-muted">{desc}</span>
                <kbd className="ml-3 shrink-0 rounded border border-border px-2 py-0.5 font-mono-tabular text-[10px] text-text-secondary">{key}</kbd>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* App info */}
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-1.5"><Info size={14} />About</CardTitle></CardHeader>
        <CardContent className="space-y-1 text-xs text-text-muted">
          <p><span className="font-medium text-text-secondary">Application:</span> {ROADMAP_META.title}</p>
          <p><span className="font-medium text-text-secondary">Version:</span> 3.0.0 — InsForge Edition</p>
          <p><span className="font-medium text-text-secondary">Backend:</span> InsForge SDK v1.4.3</p>
          <p><span className="font-medium text-text-secondary">Stack:</span> React 19 · TypeScript · Vite · Tailwind CSS v4 · InsForge · React Query</p>
        </CardContent>
      </Card>

      {/* Reset dialog */}
      <DialogRoot open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent title="Reset All Progress?" description="This erases every status, date, note, XP, and session. Your topics and seed data remain. Export a backup first!">
          <p className="mb-4 text-sm font-medium text-danger">This cannot be undone.</p>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setResetOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleReset} className="gap-2"><RotateCcw size={14} />Yes, Reset Everything</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
