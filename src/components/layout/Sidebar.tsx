import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronsLeft, Terminal } from 'lucide-react'
import { NAV_ITEMS } from './nav-items'
import { useUIStore } from '@/store/useUIStore'
import { useUserStats } from '@/lib/data-hooks'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)
  const { data: stats } = useUserStats()
  const xp = stats?.total_xp ?? 0
  const level = Math.floor(xp / 150) + 1
  const xpIntoLevel = xp % 150
  const xpForNextLevel = 150

  const closeMobileNav = () => setMobileNavOpen(false)

  return (
    <motion.aside
      aria-label="Main navigation"
      className={cn(
        'fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-border glass transition-[width,transform] duration-300 ease-out',
        collapsed ? 'md:w-[72px]' : 'md:w-[272px]',
        mobileNavOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full',
        'md:translate-x-0'
      )}
    >
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
          <Terminal size={17} strokeWidth={2.25} aria-hidden />
        </div>
        {(!collapsed || mobileNavOpen) && (
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-sm font-semibold text-text-primary">
              IT Career Roadmap
            </p>
            <p className="truncate text-[11px] text-text-muted">Web Dev → DevOps</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const showLabel = !collapsed || mobileNavOpen
          const link = (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={closeMobileNav}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-out',
                  isActive
                    ? 'bg-accent-soft text-text-primary shadow-glow'
                    : 'text-text-secondary hover:bg-accent/[0.06] hover:text-text-primary'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-accent-hover shadow-[0_0_8px_rgba(161,18,47,0.6)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className={cn('shrink-0', isActive ? 'text-accent-strong' : '')}
                    aria-hidden
                  />
                  {showLabel && <span className="truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          )

          if (showLabel) return link

          return (
            <Tooltip key={item.path} delayDuration={200}>
              <TooltipTrigger asChild>{link}</TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          )
        })}
      </nav>

      {/* Level / XP footer */}
      <div className="border-t border-border p-3">
        {(!collapsed || mobileNavOpen) ? (
          <div className="rounded-lg bg-surface-raised p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-display font-semibold text-text-primary">Level {level}</span>
              <span className="font-mono-tabular text-text-muted">
                {xpIntoLevel}/{xpForNextLevel} XP
              </span>
            </div>
            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-hover"
              role="progressbar"
              aria-valuenow={xpIntoLevel}
              aria-valuemin={0}
              aria-valuemax={xpForNextLevel}
              aria-label={`Level ${level} progress`}
            >
              <div
                className="h-full rounded-full bg-gradient-progress transition-all duration-300 ease-out"
                style={{ width: `${Math.min(100, (xpIntoLevel / xpForNextLevel) * 100)}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex h-9 items-center justify-center rounded-lg bg-surface-raised font-mono-tabular text-xs font-semibold text-accent-strong">
            L{level}
          </div>
        )}

        <button
          type="button"
          onClick={toggleSidebar}
          className="mt-2 hidden h-9 w-full items-center justify-center gap-2 rounded-lg text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary md:flex"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronsLeft
            size={16}
            className={cn('transition-transform duration-300', collapsed && 'rotate-180')}
            aria-hidden
          />
          {!collapsed && <span className="text-xs">Collapse</span>}
        </button>
      </div>
    </motion.aside>
  )
}
