import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from 'cmdk'
import { Compass, FlaskConical, FolderKanban, Library } from 'lucide-react'
import { NAV_ITEMS } from './nav-items'
import { useTopics, useLabs, useProjects } from '@/lib/data-hooks'
import { useLocale } from '@/lib/locale'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { t } = useLocale()
  const navigate = useNavigate()
  const { data: topics = [] } = useTopics()
  const { data: labs = [] } = useLabs()
  const { data: projects = [] } = useProjects()

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const go = (path: string) => {
    navigate(path)
    setOpen(false)
  }

  const topicResults = useMemo(() => topics.slice(0, 200), [topics])

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      label={t('Global command palette')}
      shouldFilter
      overlayClassName="fixed inset-0 z-[99] bg-ink/75 backdrop-blur-sm"
      contentClassName="fixed left-1/2 top-[18%] z-[100] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-border-strong glass-card bg-surface-raised shadow-card"
      className="flex flex-col"
    >
        <div className="flex items-center border-b border-border px-3">
          <CommandInput
            placeholder={t('Search topics, labs, projects…')}
            aria-label={t('Search command palette')}
            className="h-12 w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-text-muted sm:inline">
            ESC
          </kbd>
        </div>
        <CommandList className="max-h-[60vh] overflow-y-auto p-2">
          <CommandEmpty className="py-8 text-center text-sm text-text-muted">
            {t('No results found.')}
          </CommandEmpty>

          <CommandGroup heading={t('Pages')} className="px-1 pb-2 text-[11px] uppercase tracking-wide text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
            {NAV_ITEMS.map((item) => (
              <CommandItem
                key={item.path}
                value={`page ${t(item.label)}`}
                onSelect={() => go(item.path)}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-text-secondary data-[selected=true]:bg-accent-soft data-[selected=true]:text-text-primary"
              >
                <Compass size={15} aria-hidden />
                {t(item.label)}
              </CommandItem>
            ))}
          </CommandGroup>

          {topicResults.length > 0 && (
            <CommandGroup heading={t('Topics')} className="px-1 pb-2 text-[11px] uppercase tracking-wide text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
              {topicResults.map((topic) => (
                <CommandItem
                  key={topic.id}
                  value={`topic ${topic.title}`}
                  onSelect={() => go(`/learning-tracker/${topic.id}`)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-text-secondary data-[selected=true]:bg-accent-soft data-[selected=true]:text-text-primary"
                >
                  <Library size={15} aria-hidden />
                  {topic.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {labs.length > 0 && (
            <CommandGroup heading={t('Labs')} className="px-1 pb-2 text-[11px] uppercase tracking-wide text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
              {labs.map((lab) => (
                <CommandItem
                  key={lab.id}
                  value={`lab ${lab.name}`}
                  onSelect={() => go('/labs')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-text-secondary data-[selected=true]:bg-accent-soft data-[selected=true]:text-text-primary"
                >
                  <FlaskConical size={15} aria-hidden />
                  {lab.name}
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {projects.length > 0 && (
            <CommandGroup heading={t('Projects')} className="px-1 pb-2 text-[11px] uppercase tracking-wide text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={`project ${project.name}`}
                  onSelect={() => go('/projects')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-text-secondary data-[selected=true]:bg-accent-soft data-[selected=true]:text-text-primary"
                >
                  <FolderKanban size={15} aria-hidden />
                  {project.name}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
    </CommandDialog>
  )
}
