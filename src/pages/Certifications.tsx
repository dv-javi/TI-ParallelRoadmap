import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, Clock, BookOpen, CheckCircle2 } from 'lucide-react'
import { useCertifications, useUpdateCertification } from '@/lib/data-hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectItem } from '@/components/ui/select'
import { DialogRoot, DialogContent, DialogClose } from '@/components/ui/dialog'
import type { Certification } from '@/types'
import type { CertificationStatus } from '@/types/certification'
import { cn } from '@/lib/utils'
import { useLocale } from '@/lib/locale'

const STATUS_COLORS: Record<CertificationStatus, string> = {
  'not-started': 'text-text-muted border-border bg-surface-raised',
  studying: 'text-info border-info/30 bg-info-soft',
  scheduled: 'text-warning border-warning/30 bg-warning-soft',
  passed: 'text-success border-success/30 bg-success-soft',
}
const STATUS_LABELS: Record<CertificationStatus, string> = {
  'not-started': 'Not Started', studying: 'Studying', scheduled: 'Scheduled', passed: 'Passed ✓',
}

export function Certifications() {
  const { t } = useLocale()
  const { data: certifications = [] } = useCertifications()
  const updateCertificationMut = useUpdateCertification()
  const [editing, setEditing] = useState<Certification | null>(null)
  const [form, setForm] = useState<Partial<Certification>>({})

  const openEdit = (cert: Certification) => {
    setEditing(cert)
    setForm({ status: cert.status, progress: cert.progress, estimatedStudyHours: cert.estimatedStudyHours, targetDate: cert.targetDate ?? '', notes: cert.notes })
  }

  const save = () => {
    if (!editing) return
    updateCertificationMut.mutate({ id: editing.id, ...form as Partial<Omit<Certification, 'id'>> })
    setEditing(null)
  }

  const passed = certifications.filter((c) => c.status === 'passed').length
  const studying = certifications.filter((c) => c.status === 'studying' || c.status === 'scheduled').length

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-5xl flex-col gap-5">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Certifications")}</h1>
        <p className="mt-1 text-sm text-text-secondary">
          <span className="font-mono-tabular font-semibold text-success">{passed}</span> {t("obtained ·")}{' '}
          <span className="font-mono-tabular font-semibold text-info">{studying}</span> {t("in progress ·")}{' '}
          <span className="font-mono-tabular">{certifications.length}</span> {t("total")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <motion.div key={cert.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -2 }} transition={{ delay: i * 0.05 }}>
            <Card className="flex h-full flex-col p-5 transition-all duration-200 hover:border-border-strong hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border', STATUS_COLORS[cert.status])}>
                    {cert.status === 'passed' ? <CheckCircle2 size={16} /> : <Award size={16} />}
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-text-primary leading-tight">{cert.name}</p>
                    <p className="text-xs text-text-muted">{cert.provider}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-medium', STATUS_COLORS[cert.status])}>
                    {STATUS_LABELS[cert.status]}
                  </span>
                  <span className="font-mono-tabular font-semibold text-text-primary">{cert.progress}%</span>
                </div>
                <Progress value={cert.progress} indicatorClassName={cert.status === 'passed' ? 'bg-success' : undefined} />
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-text-muted">
                <div className="flex items-center gap-1.5">
                  <Clock size={11} /><span>{cert.estimatedStudyHours}{t("h estimated study time")}</span>
                </div>
                {cert.targetDate && (
                  <div className="flex items-center gap-1.5">
                    <Calendar size={11} /><span>{t("Target:")}{' '}{cert.targetDate}</span>
                  </div>
                )}
                {cert.notes && (
                  <div className="flex items-start gap-1.5">
                    <BookOpen size={11} className="mt-0.5 shrink-0" /><span className="line-clamp-2">{cert.notes}</span>
                  </div>
                )}
              </div>
              <button type="button" onClick={() => openEdit(cert)} aria-label={`Manage ${cert.name} progress`}
                className="mt-4 flex min-h-10 w-full items-center justify-between border-t border-border pt-3 text-xs font-medium text-text-secondary transition-colors hover:text-accent">
                {t("Manage study progress")}{' '}<ArrowUpRight size={14} />
              </button>
            </Card>
          </motion.div>
        ))}
      </div>

      <DialogRoot open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent title={`Edit — ${editing?.name}`} description="Update your study progress and details.">
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Status")}</label>
              <Select value={form.status} onValueChange={(v) => setForm((f) => ({ ...f, status: v as CertificationStatus }))} className="mt-1">
                <SelectItem value="not-started">{t("Not Started")}</SelectItem>
                <SelectItem value="studying">{t("Studying")}</SelectItem>
                <SelectItem value="scheduled">{t("Scheduled")}</SelectItem>
                <SelectItem value="passed">{t("Passed")}</SelectItem>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Progress:")}{' '}{form.progress ?? 0}%</label>
              <input type="range" min={0} max={100} value={form.progress ?? 0}
                onChange={(e) => setForm((f) => ({ ...f, progress: Number(e.target.value) }))}
                className="mt-1 w-full accent-accent" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("Est. Study Hours")}</label>
                <Input type="number" value={form.estimatedStudyHours ?? ''} onChange={(e) => setForm((f) => ({ ...f, estimatedStudyHours: Number(e.target.value) }))} className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary">{t("Target Date")}</label>
                <Input type="date" value={form.targetDate ?? ''} onChange={(e) => setForm((f) => ({ ...f, targetDate: e.target.value || null }))} className="mt-1" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Notes")}</label>
              <Textarea value={form.notes ?? ''} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={3} className="mt-1" />
            </div>
            <div className="flex justify-end gap-2">
              <DialogClose asChild><Button variant="secondary" type="button">{t("Cancel")}</Button></DialogClose>
              <Button onClick={save}>{t("Save Changes")}</Button>
            </div>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
