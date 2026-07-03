import { useLocation, Link } from 'react-router-dom'
import { Flame, Menu, Search } from 'lucide-react'
import { NAV_ITEMS } from './nav-items'
import { dispatchOpenCommandPalette } from '@/lib/open-command-palette'
import { useUserStats } from '@/lib/data-hooks'
import { useAuth } from '@/lib/auth'
import { useUIStore } from '@/store/useUIStore'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function Topbar() {
  const location = useLocation()
  const { data: stats } = useUserStats()
  const { user } = useAuth()
  const toggleMobileNav = useUIStore((s) => s.toggleMobileNav)
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)

  const streak = stats?.current_streak ?? 0
  const current = NAV_ITEMS.find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
  )

  const initials = (user?.profile?.name as string | undefined)
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() ?? 'ME'

  return (
    <header className="glass sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border px-4 sm:h-16 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={toggleMobileNav}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary md:hidden"
          aria-label="Open navigation menu"
          aria-expanded={mobileNavOpen}
        >
          <Menu size={18} aria-hidden />
        </button>
        <h1 className="truncate font-display text-sm font-semibold text-text-primary sm:text-base">
          {current?.label ?? 'Dashboard'}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={dispatchOpenCommandPalette}
          aria-label="Open search (Command K)"
          className="flex h-9 items-center gap-2 rounded-lg border border-border bg-surface-raised px-2.5 text-sm text-text-muted transition-colors hover:border-border-strong hover:text-text-secondary sm:w-52 sm:px-3 lg:w-64"
        >
          <Search size={15} aria-hidden />
          <span className="hidden flex-1 text-left sm:inline">Search…</span>
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono-tabular text-[10px] lg:inline">
            ⌘K
          </kbd>
        </button>

        <div
          className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-raised px-2.5 text-sm text-text-secondary sm:px-3"
          role="status"
          aria-label={`Current daily streak: ${streak} days`}
        >
          <Flame size={15} className="text-warning" aria-hidden />
          <span className="font-mono-tabular font-semibold text-text-primary">{streak}</span>
        </div>

        <Link to="/profile" aria-label="Open profile">
          <Avatar>
            <AvatarImage src={user?.profile?.avatar_url as string | undefined} alt="" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  )
}
