import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Pencil, CheckCircle2, Circle, PlayCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLabs, useAddLab, useUpdateLab, useDeleteLab, useSetLabStatus } from '@/lib/data-hooks'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectItem } from '@/components/ui/select'
import { DialogRoot, DialogContent, DialogClose } from '@/components/ui/dialog'
import { DifficultyBadge, StatusBadge } from '@/components/shared/badges'
import type { Lab, ItemStatus, Difficulty } from '@/types'
import { useLocale } from '@/lib/locale'

const labSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  technology: z.string().min(1, 'Technology is required'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedHours: z.number().min(0.5).max(100),
  notes: z.string(),
  projectId: z.string().nullable(),
})
type LabForm = z.infer<typeof labSchema>

const CYCLE: Record<ItemStatus, ItemStatus> = {
  'not-started': 'in-progress', 'in-progress': 'completed', completed: 'not-started',
}

export function Labs() {
  const { t } = useLocale()
  const { data: labs = [] } = useLabs()
  const addLabMut = useAddLab()
  const updateLabMut = useUpdateLab()
  const deleteLabMut = useDeleteLab()
  const setLabStatusMut = useSetLabStatus()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Lab | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Lab | null>(null)
  const [statusFilter, setStatusFilter] = useState<ItemStatus | ''>('')
  const [diffFilter, setDiffFilter] = useState<Difficulty | ''>('')

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<LabForm>({
    resolver: zodResolver(labSchema) as any,
    defaultValues: { name: '', technology: '', difficulty: 'beginner', estimatedHours: 1, notes: '', projectId: null },
  })

  const openNew = () => { setEditing(null); reset({ name: '', technology: '', difficulty: 'beginner', estimatedHours: 1, notes: '', projectId: null }); setDialogOpen(true) }
  const openEdit = (lab: Lab) => {
    setEditing(lab)
    reset({ name: lab.name, technology: lab.technology, difficulty: lab.difficulty, estimatedHours: lab.estimatedHours, notes: lab.notes, projectId: lab.projectId })
    setDialogOpen(true)
  }

  const onSubmit = (data: LabForm) => {
    if (editing) updateLabMut.mutate({ id: editing.id, ...data })
    else addLabMut.mutate({ ...data, status: 'not-started' })
    setDialogOpen(false)
  }

  const filtered = labs.filter((l) => {
    if (statusFilter && l.status !== statusFilter) return false
    if (diffFilter && l.difficulty !== diffFilter) return false
    return true
  })

  const completed = labs.filter((l) => l.status === 'completed').length

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Labs")}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-mono-tabular font-semibold text-success">{completed}</span> / <span className="font-mono-tabular">{labs.length}</span> {t("completed")}</p>
        </div>
        <Button onClick={openNew} className="gap-1.5"><Plus size={15} />{t("Add Lab")}</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Select value={statusFilter || undefined} onValueChange={(v) => setStatusFilter(v === '__all__' ? '' : v as ItemStatus)} placeholder={t("All Statuses")} className="w-[160px]">
          <SelectItem value="__all__">{t("All Statuses")}</SelectItem>
          <SelectItem value="not-started">{t("Not Started")}</SelectItem>
          <SelectItem value="in-progress">{t("In Progress")}</SelectItem>
          <SelectItem value="completed">{t("Completed")}</SelectItem>
        </Select>
        <Select value={diffFilter || undefined} onValueChange={(v) => setDiffFilter(v === '__all__' ? '' : v as Difficulty)} placeholder={t("All Levels")} className="w-[140px]">
          <SelectItem value="__all__">{t("All Levels")}</SelectItem>
          <SelectItem value="beginner">{t("Beginner")}</SelectItem>
          <SelectItem value="intermediate">{t("Intermediate")}</SelectItem>
          <SelectItem value="advanced">{t("Advanced")}</SelectItem>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface-raised">
            <tr>
              {['', 'Lab Name', 'Technology', 'Difficulty', 'Est. Time', 'Status', 'Notes', ''].map((h, i) => (
                <th key={i} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface">
            <AnimatePresence initial={false}>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="py-16 text-center text-sm text-text-muted">{t("No labs yet. Add your first lab!")}</td></tr>
              ) : filtered.map((lab, i) => (
                <motion.tr key={lab.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.02 }} className="group hover:bg-surface-hover">
                  <td className="px-4 py-3">
                    <button aria-label={`Status: ${lab.status}. Click to advance`} onClick={() => setLabStatusMut.mutate({ id: lab.id, status: CYCLE[lab.status] })} className="rounded p-1 pointer-coarse:p-3 hover:bg-surface-hover">
                      {lab.status === 'completed' ? <CheckCircle2 size={18} className="text-success" /> :
                       lab.status === 'in-progress' ? <PlayCircle size={18} className="text-info" /> :
                       <Circle size={18} className="text-text-muted" />}
                    </button>
                  </td>
                  <td className="px-4 py-3 font-medium text-text-primary">{lab.name}</td>
                  <td className="px-4 py-3 text-text-secondary">{lab.technology}</td>
                  <td className="px-4 py-3"><DifficultyBadge difficulty={lab.difficulty} /></td>
                  <td className="px-4 py-3 font-mono-tabular text-text-secondary">{lab.estimatedHours}h</td>
                  <td className="px-4 py-3"><StatusBadge status={lab.status} /></td>
                  <td className="max-w-[200px] px-4 py-3 text-xs text-text-muted truncate">{lab.notes || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                      <button aria-label={`Edit ${lab.name}`} onClick={() => openEdit(lab)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-text-primary hover:bg-surface-hover"><Pencil size={14} /></button>
                      <button aria-label={`Delete ${lab.name}`} onClick={() => setDeleteTarget(lab)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-danger hover:bg-danger-soft"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        <div className="border-t border-border bg-surface-raised px-4 py-2.5">
          <span className="font-mono-tabular text-xs text-text-muted">{filtered.length} {t("of")}{' '}{labs.length} {t("labs")}</span>
        </div>
      </div>

      {/* Add/Edit Dialog */}
      <DialogRoot open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent title={editing ? 'Edit Lab' : 'Add Lab'} description="Fill in the lab details below.">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs font-medium text-text-secondary">{t("Lab Name *")}</label>
                <Input {...register('name')} placeholder="Install Windows Server" />
                {errors.name && <p className="text-xs text-danger">{errors.name.message}</p>}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-text-secondary">{t("Technology *")}</label>
                <Input {...register('technology')} placeholder="Windows Server" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-text-secondary">{t("Estimated Hours")}</label>
                <Input type="number" min={0.5} step={0.5} {...register('estimatedHours')} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-text-secondary">{t("Difficulty")}</label>
                <Select value={watch('difficulty')} onValueChange={(v) => setValue('difficulty', v as Difficulty)}>
                  <SelectItem value="beginner">{t("Beginner")}</SelectItem>
                  <SelectItem value="intermediate">{t("Intermediate")}</SelectItem>
                  <SelectItem value="advanced">{t("Advanced")}</SelectItem>
                </Select>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-text-secondary">{t("Notes")}</label>
              <Textarea {...register('notes')} rows={3} placeholder="Any notes about this lab…" />
            </div>
            <div className="flex justify-end gap-2">
              <DialogClose asChild><Button variant="secondary" type="button">{t("Cancel")}</Button></DialogClose>
              <Button type="submit">{editing ? 'Save Changes' : 'Add Lab'}</Button>
            </div>
          </form>
        </DialogContent>
      </DialogRoot>

      {/* Delete Confirm Dialog */}
      <DialogRoot open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent title="Delete Lab" description={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>{t("Cancel")}</Button>
            <Button variant="destructive" onClick={() => { if (deleteTarget) { deleteLabMut.mutate(deleteTarget.id); setDeleteTarget(null) } }}>{t("Delete")}</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
