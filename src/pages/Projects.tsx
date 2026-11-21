import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Pencil, CheckCircle2, Circle, PlayCircle, ExternalLink } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useProjects, useAddProject, useUpdateProject, useDeleteProject, useSetProjectStatus } from '@/lib/data-hooks'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectItem } from '@/components/ui/select'
import { DialogRoot, DialogContent, DialogClose } from '@/components/ui/dialog'
import { DifficultyBadge, StatusBadge } from '@/components/shared/badges'
import type { Project, ItemStatus, Difficulty } from '@/types'
import { useLocale } from '@/lib/locale'

const projectSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string(),
  githubUrl: z.string().url('Must be a valid URL').nullable().or(z.literal('')),
  technologies: z.string().min(1, 'Add at least one technology'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  hours: z.number().min(0),
  notes: z.string(),
})
type ProjectForm = z.infer<typeof projectSchema>

const CYCLE: Record<ItemStatus, ItemStatus> = {
  'not-started': 'in-progress', 'in-progress': 'completed', completed: 'not-started',
}

export function Projects() {
  const { t } = useLocale()
  const { data: projects = [] } = useProjects()
  const addProjectMut = useAddProject()
  const updateProjectMut = useUpdateProject()
  const deleteProjectMut = useDeleteProject()
  const setProjectStatusMut = useSetProjectStatus()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null)
  const [statusFilter, setStatusFilter] = useState<ItemStatus | ''>('')

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema) as any,
    defaultValues: { name: '', description: '', githubUrl: '', technologies: '', difficulty: 'intermediate', hours: 0, notes: '' },
  })

  const openNew = () => {
    setEditing(null)
    reset({ name: '', description: '', githubUrl: '', technologies: '', difficulty: 'intermediate', hours: 0, notes: '' })
    setDialogOpen(true)
  }
  const openEdit = (p: Project) => {
    setEditing(p)
    reset({ name: p.name, description: p.description, githubUrl: p.githubUrl ?? '', technologies: p.technologies.join(', '), difficulty: p.difficulty, hours: p.hours, notes: p.notes })
    setDialogOpen(true)
  }

  const onSubmit = (data: ProjectForm) => {
    const payload = {
      ...data,
      githubUrl: data.githubUrl || null,
      technologies: data.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      topicIds: editing?.topicIds ?? [],
      status: editing?.status ?? 'not-started' as ItemStatus,
    }
    if (editing) updateProjectMut.mutate({ id: editing.id, ...payload })
    else addProjectMut.mutate(payload)
    setDialogOpen(false)
  }

  const filtered = statusFilter ? projects.filter((p) => p.status === statusFilter) : projects
  const completed = projects.filter((p) => p.status === 'completed').length

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Projects")}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-mono-tabular font-semibold text-success">{completed}</span> / <span className="font-mono-tabular">{projects.length}</span> {t("completed")}</p>
        </div>
        <Button onClick={openNew} className="gap-1.5"><Plus size={15} />{t("Add Project")}</Button>
      </div>

      <div className="flex gap-2">
        <Select value={statusFilter || undefined} onValueChange={(v) => setStatusFilter(v === '__all__' ? '' : v as ItemStatus)} placeholder={t("All Statuses")} className="w-[160px]">
          <SelectItem value="__all__">{t("All Statuses")}</SelectItem>
          <SelectItem value="not-started">{t("Not Started")}</SelectItem>
          <SelectItem value="in-progress">{t("In Progress")}</SelectItem>
          <SelectItem value="completed">{t("Completed")}</SelectItem>
        </Select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface-raised">
            <tr>
              {['', 'Project', 'Technologies', 'Difficulty', 'Hours', 'Status', 'GitHub', ''].map((h, i) => (
                <th key={i} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface">
            <AnimatePresence initial={false}>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="py-16 text-center text-sm text-text-muted">{t("No projects yet. Add your first project!")}</td></tr>
              ) : filtered.map((proj, i) => (
                <motion.tr key={proj.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.02 }} className="group hover:bg-surface-hover">
                  <td className="px-4 py-3">
                    <button aria-label={`Status: ${proj.status}. Click to advance`} onClick={() => setProjectStatusMut.mutate({ id: proj.id, status: CYCLE[proj.status] })} className="rounded p-1 pointer-coarse:p-3 hover:bg-surface-hover">
                      {proj.status === 'completed' ? <CheckCircle2 size={18} className="text-success" /> :
                       proj.status === 'in-progress' ? <PlayCircle size={18} className="text-info" /> :
                       <Circle size={18} className="text-text-muted" />}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-text-primary">{proj.name}</p>
                      {proj.description && <p className="mt-0.5 text-xs text-text-muted line-clamp-1">{proj.description}</p>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full bg-surface-raised border border-border px-2 py-0.5 text-[10px] text-text-secondary">{t}</span>
                      ))}
                      {proj.technologies.length > 3 && <span className="text-xs text-text-muted">+{proj.technologies.length - 3}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3"><DifficultyBadge difficulty={proj.difficulty} /></td>
                  <td className="px-4 py-3 font-mono-tabular text-text-secondary">{proj.hours}h</td>
                  <td className="px-4 py-3"><StatusBadge status={proj.status} /></td>
                  <td className="px-4 py-3">
                    {proj.githubUrl ? (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-accent-strong hover:underline">
                        <ExternalLink size={12} />{t("Open")}</a>
                    ) : <span className="text-xs text-text-muted">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                      <button aria-label={`Edit ${proj.name}`} onClick={() => openEdit(proj)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-text-primary hover:bg-surface-hover"><Pencil size={14} /></button>
                      <button aria-label={`Delete ${proj.name}`} onClick={() => setDeleteTarget(proj)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-danger hover:bg-danger-soft"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        <div className="border-t border-border bg-surface-raised px-4 py-2.5">
          <span className="font-mono-tabular text-xs text-text-muted">{filtered.length} {t("of")}{' '}{projects.length} {t("projects")}</span>
        </div>
      </div>

      <DialogRoot open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent title={editing ? 'Edit Project' : 'Add Project'}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Project Name *")}</label>
              <Input {...register('name')} placeholder="Active Directory Lab" className="mt-1" />
              {errors.name && <p className="text-xs text-danger mt-0.5">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Description")}</label>
              <Textarea {...register('description')} rows={2} placeholder="Brief description…" className="mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("Technologies (comma-separated) *")}</label>
                <Input {...register('technologies')} placeholder="Docker, Nginx, Linux" className="mt-1" />
                {errors.technologies && <p className="text-xs text-danger mt-0.5">{errors.technologies.message}</p>}
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("GitHub URL")}</label>
                <Input {...register('githubUrl')} placeholder="https://github.com/…" className="mt-1" />
                {errors.githubUrl && <p className="text-xs text-danger mt-0.5">{errors.githubUrl.message}</p>}
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("Difficulty")}</label>
                <Select value={watch('difficulty')} onValueChange={(v) => setValue('difficulty', v as Difficulty)} className="mt-1">
                  <SelectItem value="beginner">{t("Beginner")}</SelectItem>
                  <SelectItem value="intermediate">{t("Intermediate")}</SelectItem>
                  <SelectItem value="advanced">{t("Advanced")}</SelectItem>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("Hours Spent")}</label>
                <Input type="number" min={0} {...register('hours')} className="mt-1" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Notes")}</label>
              <Textarea {...register('notes')} rows={2} className="mt-1" />
            </div>
            <div className="flex justify-end gap-2">
              <DialogClose asChild><Button variant="secondary" type="button">{t("Cancel")}</Button></DialogClose>
              <Button type="submit">{editing ? 'Save Changes' : 'Add Project'}</Button>
            </div>
          </form>
        </DialogContent>
      </DialogRoot>

      <DialogRoot open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent title="Delete Project" description={`Delete "${deleteTarget?.name}"? This cannot be undone.`}>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>{t("Cancel")}</Button>
            <Button variant="destructive" onClick={() => { if (deleteTarget) { deleteProjectMut.mutate(deleteTarget.id); setDeleteTarget(null) } }}>{t("Delete")}</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
