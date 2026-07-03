import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Pencil, ExternalLink, Briefcase } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useJobApplications, useAddJobApplication, useUpdateJobApplication, useDeleteJobApplication } from '@/lib/data-hooks'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectItem } from '@/components/ui/select'
import { DialogRoot, DialogContent, DialogClose } from '@/components/ui/dialog'
import type { JobApplication, JobStatus } from '@/types'
import type { WorkMode } from '@/types/job'
import { cn } from '@/lib/utils'

const STATUS_META: Record<JobStatus, { label: string; color: string }> = {
  wishlist:            { label: 'Wishlist',           color: 'default' },
  applied:             { label: 'Applied',            color: 'info' },
  interview:           { label: 'Interview',          color: 'warning' },
  'technical-interview':{ label: 'Technical Round',  color: 'warning' },
  offer:               { label: 'Offer 🎉',           color: 'success' },
  accepted:            { label: 'Accepted ✓',         color: 'success' },
  rejected:            { label: 'Rejected',           color: 'danger' },
}

const jobSchema = z.object({
  company:       z.string().min(1, 'Company is required'),
  position:      z.string().min(1, 'Position is required'),
  salary:        z.string(),
  country:       z.string(),
  workMode:      z.enum(['remote', 'hybrid', 'office']),
  status:        z.enum(['wishlist','applied','interview','technical-interview','offer','accepted','rejected']),
  applicationDate: z.string(),
  interviewDate:   z.string(),
  followUpDate:    z.string(),
  notes:           z.string(),
  interviewNotes:  z.string(),
  link:            z.string(),
  linkedinUrl:     z.string(),
  cvVersion:       z.string(),
})
type JobForm = z.infer<typeof jobSchema>

const EMPTY: JobForm = {
  company:'', position:'', salary:'', country:'', workMode:'remote', status:'wishlist',
  applicationDate:'', interviewDate:'', followUpDate:'', notes:'', interviewNotes:'', link:'', linkedinUrl:'', cvVersion:'',
}

export function JobTracker() {
  const { data: jobs = [] } = useJobApplications()
  const addJobMut = useAddJobApplication()
  const updateJobMut = useUpdateJobApplication()
  const deleteJobMut = useDeleteJobApplication()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<JobApplication | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<JobApplication | null>(null)
  const [statusFilter, setStatusFilter] = useState<JobStatus | ''>('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<JobForm>({
    resolver: zodResolver(jobSchema), defaultValues: EMPTY,
  })

  const openNew = () => { setEditing(null); reset(EMPTY); setDialogOpen(true) }
  const openEdit = (j: JobApplication) => {
    setEditing(j)
    reset({
      company: j.company, position: j.position, salary: j.salary ?? '', country: j.country ?? '',
      workMode: j.workMode ?? 'remote', status: j.status, applicationDate: j.applicationDate ?? '',
      interviewDate: j.interviewDate ?? '', followUpDate: j.followUpDate ?? '',
      notes: j.notes, interviewNotes: j.interviewNotes ?? '', link: j.link ?? '',
      linkedinUrl: j.linkedinUrl ?? '', cvVersion: j.cvVersion ?? '',
    })
    setDialogOpen(true)
  }

  const onSubmit = (data: JobForm) => {
    const payload = {
      ...data,
      salary: data.salary || null, country: data.country || '',
      applicationDate: data.applicationDate || null, interviewDate: data.interviewDate || null,
      followUpDate: data.followUpDate || null, link: data.link || null,
      linkedinUrl: data.linkedinUrl || null, cvVersion: data.cvVersion || null,
    }
    if (editing) updateJobMut.mutate({ id: editing.id, ...payload })
    else addJobMut.mutate(payload)
    setDialogOpen(false)
  }

  const filtered = statusFilter ? jobs.filter((j) => j.status === statusFilter) : jobs

  const pipeline: Record<JobStatus, number> = {
    wishlist: 0, applied: 0, interview: 0, 'technical-interview': 0, offer: 0, accepted: 0, rejected: 0,
  }
  jobs.forEach((j) => { pipeline[j.status]++ })

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">Job Tracker</h1>
          <p className="mt-1 text-sm text-text-secondary"><span className="font-mono-tabular">{jobs.length}</span> applications tracked</p>
        </div>
        <Button onClick={openNew} className="gap-1.5"><Plus size={15} />Add Application</Button>
      </div>

      {/* Pipeline overview */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(STATUS_META) as JobStatus[]).map((s) => (
          <button key={s} onClick={() => setStatusFilter(statusFilter === s ? '' : s)}
            className={cn('flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              statusFilter === s ? 'border-accent bg-accent-soft text-text-primary' : 'border-border bg-surface-raised text-text-muted hover:text-text-secondary')}>
            {STATUS_META[s].label}
            {pipeline[s] > 0 && <span className="font-mono-tabular font-bold">{pipeline[s]}</span>}
          </button>
        ))}
        {statusFilter && <button onClick={() => setStatusFilter('')} className="text-xs text-text-muted underline">Clear</button>}
      </div>

      {/* Applications */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <Briefcase size={28} className="text-text-muted" />
          <p className="text-sm text-text-secondary">No applications yet</p>
          <Button onClick={openNew} size="sm" className="gap-1"><Plus size={13} />Add your first application</Button>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {filtered.map((job, i) => {
              const meta = STATUS_META[job.status]
              const isExpanded = expandedId === job.id
              return (
                <motion.div key={job.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ delay: i * 0.02 }}>
                  <div className="group rounded-xl border border-border bg-surface p-4 hover:border-border-strong transition-colors">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-text-primary">{job.company}</span>
                          <span className="text-text-muted">·</span>
                          <span className="text-text-secondary">{job.position}</span>
                          {job.workMode && (
                            <span className="rounded-full bg-surface-raised border border-border px-2 py-0.5 text-[10px] text-text-muted capitalize">{job.workMode}</span>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-text-muted">
                          {job.country && <span>{job.country}</span>}
                          {job.salary && <span>💰 {job.salary}</span>}
                          {job.applicationDate && <span>Applied {job.applicationDate}</span>}
                          {job.followUpDate && <span className="text-warning">Follow-up {job.followUpDate}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn('rounded-full border px-2.5 py-1 text-xs font-medium',
                          meta.color === 'info' && 'border-info/30 bg-info-soft text-info',
                          meta.color === 'warning' && 'border-warning/30 bg-warning-soft text-warning',
                          meta.color === 'success' && 'border-success/30 bg-success-soft text-success',
                          meta.color === 'danger' && 'border-danger/30 bg-danger-soft text-danger',
                          meta.color === 'default' && 'border-border bg-surface-raised text-text-muted')}>
                          {meta.label}
                        </span>
                        {job.link && <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-strong"><ExternalLink size={14} /></a>}
                        <button onClick={() => setExpandedId(isExpanded ? null : job.id)} className="text-xs text-text-muted hover:text-text-secondary">{isExpanded ? 'Less' : 'More'}</button>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openEdit(job)} className="rounded p-1 text-text-muted hover:text-text-primary hover:bg-surface-hover"><Pencil size={13} /></button>
                          <button onClick={() => setDeleteTarget(job)} className="rounded p-1 text-text-muted hover:text-danger hover:bg-danger-soft"><Trash2 size={13} /></button>
                        </div>
                      </div>
                    </div>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                          className="mt-3 border-t border-border pt-3 text-sm text-text-secondary space-y-2">
                          {job.notes && <p><span className="font-medium text-text-muted text-xs">Notes: </span>{job.notes}</p>}
                          {job.interviewNotes && <p><span className="font-medium text-text-muted text-xs">Interview notes: </span>{job.interviewNotes}</p>}
                          {job.interviewDate && <p className="text-xs text-text-muted">Interview date: {job.interviewDate}</p>}
                          {job.cvVersion && <p className="text-xs text-text-muted">CV version: {job.cvVersion}</p>}
                          {job.linkedinUrl && <a href={job.linkedinUrl} target="_blank" rel="noopener noreferrer" className="block text-xs text-accent-strong hover:underline">LinkedIn: {job.linkedinUrl}</a>}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <DialogRoot open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent title={editing ? 'Edit Application' : 'Add Application'} className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-text-secondary">Company *</label>
                <Input {...register('company')} placeholder="Google" className="mt-1" />
                {errors.company && <p className="text-xs text-danger">{errors.company.message}</p>}
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Position *</label>
                <Input {...register('position')} placeholder="IT Support L1" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Status</label>
                <Select value={watch('status')} onValueChange={(v) => setValue('status', v as JobStatus)} className="mt-1 w-full">
                  {(Object.keys(STATUS_META) as JobStatus[]).map((s) => (
                    <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Work Mode</label>
                <Select value={watch('workMode')} onValueChange={(v) => setValue('workMode', v as WorkMode)} className="mt-1 w-full">
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="office">Office</SelectItem>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Country</label>
                <Input {...register('country')} placeholder="Colombia" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Salary / Range</label>
                <Input {...register('salary')} placeholder="$2,000/mo" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Application Date</label>
                <Input type="date" {...register('applicationDate')} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Interview Date</label>
                <Input type="date" {...register('interviewDate')} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">Follow-up Date</label>
                <Input type="date" {...register('followUpDate')} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">CV Version</label>
                <Input {...register('cvVersion')} placeholder="v3-it-support" className="mt-1" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">Job URL</label>
              <Input {...register('link')} placeholder="https://…" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">LinkedIn URL</label>
              <Input {...register('linkedinUrl')} placeholder="https://linkedin.com/in/…" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">Notes</label>
              <Textarea {...register('notes')} rows={2} className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">Interview Notes</label>
              <Textarea {...register('interviewNotes')} rows={2} className="mt-1" />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <DialogClose asChild><Button variant="secondary" type="button">Cancel</Button></DialogClose>
              <Button type="submit">{editing ? 'Save Changes' : 'Add Application'}</Button>
            </div>
          </form>
        </DialogContent>
      </DialogRoot>

      <DialogRoot open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent title="Delete Application" description={`Delete application to "${deleteTarget?.company}"? This cannot be undone.`}>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { if (deleteTarget) { deleteJobMut.mutate(deleteTarget.id); setDeleteTarget(null) } }}>Delete</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
