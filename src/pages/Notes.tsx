import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Pin, Search, Tag, X, PenLine } from 'lucide-react'
import { useNotes, useAddNote, useUpdateNote, useDeleteNote } from '@/lib/data-hooks'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { DialogRoot, DialogContent, DialogClose } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { Note } from '@/types'
import { useLocale } from '@/lib/locale'

function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function Notes() {
  const { t } = useLocale()
  const { data: notes = [] } = useNotes()
  const addNoteMut   = useAddNote()
  const updateNoteMut = useUpdateNote()
  const deleteNoteMut = useDeleteNote()

  const [search, setSearch]       = useState('')
  const [activeTag, setActiveTag] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing]     = useState<Note | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Note | null>(null)

  // Form state
  const [title,   setTitle]   = useState('')
  const [content, setContent] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags,    setTags]    = useState<string[]>([])

  const allTags = useMemo(
    () => Array.from(new Set(notes.flatMap((n) => n.tags))).sort(),
    [notes]
  )

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return notes.filter((n) => {
      const matchSearch = !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some((t) => t.includes(q))
      const matchTag    = !activeTag || n.tags.includes(activeTag)
      return matchSearch && matchTag
    }).sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })
  }, [notes, search, activeTag])

  const openNew = () => {
    setEditing(null); setTitle(''); setContent(''); setTags([])
    setTagInput(''); setDialogOpen(true)
  }
  const openEdit = (n: Note) => {
    setEditing(n); setTitle(n.title); setContent(n.content)
    setTags(n.tags); setTagInput(''); setDialogOpen(true)
  }

  const addTag = () => {
    const t = tagInput.trim().toLowerCase()
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t])
    setTagInput('')
  }

  const save = () => {
    if (!title.trim()) return
    if (editing) updateNoteMut.mutate({ id: editing.id, title, content, tags })
    else          addNoteMut.mutate({ title, content, tags, pinned: false })
    setDialogOpen(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-5xl flex-col gap-5">

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Notes")}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-mono-tabular">{notes.length}</span> {t("notes ·")}{' '}
            <span className="font-mono-tabular font-semibold text-warning">{notes.filter((n) => n.pinned).length}</span> {t("pinned")}</p>
        </div>
        <Button onClick={openNew} className="gap-1.5"><Plus size={15} />{t("New Note")}</Button>
      </div>

      {/* Search + tag filters */}
      <div className="flex flex-col gap-2">
        <Input leftIcon={<Search size={14} />} placeholder="Search notes…"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setActiveTag('')}
              className={cn('rounded-full border px-2.5 py-0.5 text-xs',
                !activeTag ? 'border-accent bg-accent-soft text-accent-strong' : 'border-border text-text-muted hover:text-text-secondary')}>
              {t("All")}</button>
            {allTags.map((t) => (
              <button key={t} onClick={() => setActiveTag(activeTag === t ? '' : t)}
                className={cn('flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs',
                  activeTag === t ? 'border-accent bg-accent-soft text-accent-strong' : 'border-border text-text-muted hover:text-text-secondary')}>
                <Tag size={9} />{t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notes grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <PenLine size={28} className="text-text-muted" />
          <p className="text-sm text-text-secondary">{notes.length === 0 ? 'No notes yet — create your first one!' : 'No notes match your filters.'}</p>
          {notes.length === 0 && <Button onClick={openNew} size="sm" className="gap-1"><Plus size={13} />{t("New Note")}</Button>}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {filtered.map((note, i) => (
              <motion.div key={note.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.03 }}
                className="group relative flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card-hover">

                {/* Pin ribbon */}
                {note.pinned && (
                  <div className="absolute right-3 top-3 text-warning"><Pin size={13} /></div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-text-primary leading-snug pr-4">{note.title}</h3>
                </div>

                {note.content && (
                  <p className="line-clamp-4 text-xs leading-relaxed text-text-muted">{note.content}</p>
                )}

                {note.tags.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1 pt-1">
                    {note.tags.map((t) => (
                      <span key={t} className="rounded-full bg-surface-raised border border-border px-1.5 py-0.5 text-[10px] text-text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-border pt-2 mt-1">
                  <span className="text-[10px] text-text-muted">{formatRelative(note.updatedAt)}</span>
                <div className="flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                    <button aria-label={note.pinned ? 'Unpin note' : 'Pin note'} onClick={() => updateNoteMut.mutate({ id: note.id, pinned: !note.pinned })} title={note.pinned ? 'Unpin' : 'Pin'}
                      className={cn('rounded p-1 pointer-coarse:p-3.5 hover:bg-surface-hover', note.pinned ? 'text-warning' : 'text-text-muted')}>
                      <Pin size={12} />
                    </button>
                    <button aria-label={`Edit ${note.title}`} onClick={() => openEdit(note)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-text-primary hover:bg-surface-hover">
                      <PenLine size={12} />
                    </button>
                    <button aria-label={`Delete ${note.title}`} onClick={() => setDeleteTarget(note)} className="rounded p-1 pointer-coarse:p-3.5 text-text-muted hover:text-danger hover:bg-danger-soft">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Create/Edit dialog */}
      <DialogRoot open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent title={editing ? 'Edit Note' : 'New Note'} className="max-w-2xl">
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Title")}</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder={t("Note title…")} className="mt-1" autoFocus />
            </div>
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Content")}</label>
              <Textarea value={content} onChange={(e) => setContent(e.target.value)}
                placeholder={t("Write your note here…")} className="mt-1 min-h-[180px]" />
            </div>
            {/* Tags */}
            <div>
              <label className="text-xs font-medium text-text-secondary">{t("Tags")}</label>
              <div className="mt-1 flex gap-2">
                <Input value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                  placeholder="Add tag…"
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }} />
                <Button variant="secondary" size="sm" onClick={addTag} type="button">{t("Add")}</Button>
              </div>
              {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span key={t} className="flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs text-accent-strong">
                      {t}
                      <button onClick={() => setTags((prev) => prev.filter((x) => x !== t))} className="opacity-60 hover:opacity-100"><X size={10} /></button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <DialogClose asChild><Button variant="secondary" type="button">{t("Cancel")}</Button></DialogClose>
              <Button onClick={save} disabled={!title.trim()}>{editing ? 'Save Changes' : 'Create Note'}</Button>
            </div>
          </div>
        </DialogContent>
      </DialogRoot>

      {/* Delete confirm */}
      <DialogRoot open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent title="Delete Note" description={`Delete "${deleteTarget?.title}"? This cannot be undone.`}>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>{t("Cancel")}</Button>
            <Button variant="destructive" onClick={() => { if (deleteTarget) { deleteNoteMut.mutate(deleteTarget.id); setDeleteTarget(null) } }}>{t("Delete")}</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </motion.div>
  )
}
