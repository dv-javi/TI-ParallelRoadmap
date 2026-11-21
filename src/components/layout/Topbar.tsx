import { useLocation, Link } from 'react-router-dom'
import { ChevronRight, CirclePlay, Flame, Search } from 'lucide-react'
import { NAV_ITEMS } from './nav-items'
import { dispatchOpenCommandPalette } from '@/lib/open-command-palette'
import { dispatchPlayTour } from '@/lib/play-tour'
import { useUserStats } from '@/lib/data-hooks'
import { useLocale } from '@/lib/locale'
import { LanguageSwitch } from '@/components/shared/LanguageSwitch'

export function Topbar() {
  const location = useLocation()
  const { t } = useLocale()
  const { data: stats } = useUserStats()

  const streak = stats?.current_streak ?? 0
  const current = location.pathname === '/profile'
    ? NAV_ITEMS.find((item) => item.path === '/profile')
    : [...NAV_ITEMS].sort((a, b) => b.path.length - a.path.length).find((item) => item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path))

  const parent = location.pathname.startsWith('/learning-tracker/') ? NAV_ITEMS.find((item) => item.path === '/learning-tracker') : undefined

  return (
    <header className="sticky top-0 z-30 flex min-h-14 items-center justify-between gap-3 border-b border-border bg-ink px-4 py-2 sm:min-h-16 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0">
          {parent && <div className="mb-0.5 flex items-center gap-1 text-[10px] text-text-muted"><Link to={parent.path} className="hover:text-text-secondary">{t(parent.label)}</Link><ChevronRight size={11} /><span>{t('Lesson')}</span></div>}
          <h1 className="truncate font-display text-sm font-semibold text-text-primary sm:text-base">{t(current?.label ?? 'Overview')}</h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={dispatchPlayTour}
          aria-label={t('Play Tutorial')}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-raised px-2.5 text-sm text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary sm:px-3"
        >
          <CirclePlay size={15} aria-hidden />
          <span className="hidden md:inline">{t('Play Tutorial')}</span>
        </button>
        <LanguageSwitch />
        <button
          type="button"
          onClick={dispatchOpenCommandPalette}
          aria-label={t('Open search (Command K)')}
          className="flex h-9 items-center gap-2 rounded-lg border border-border bg-surface-raised px-2.5 text-sm text-text-muted transition-colors hover:border-border-strong hover:text-text-secondary sm:w-52 sm:px-3 lg:w-64"
        >
          <Search size={15} aria-hidden />
          <span className="hidden flex-1 text-left sm:inline">{t('Search…')}</span>
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono-tabular text-[10px] lg:inline">
            ⌘K
          </kbd>
        </button>

        <div
          className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-raised px-2.5 text-sm text-text-secondary sm:px-3"
          role="status"
          aria-label={t('Current daily streak: {count} days').replace('{count}', String(streak))}
        >
          <Flame size={15} className="text-warning" aria-hidden />
          <span className="font-mono-tabular font-semibold text-text-primary">{streak}</span>
        </div>

      </div>
    </header>
  )
}
