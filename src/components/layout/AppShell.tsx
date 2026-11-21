import type { ReactNode } from 'react'
import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Topbar } from './Topbar'
import { BottomNav } from './BottomNav'
import { CommandPalette } from './CommandPalette'
import { NAV_ITEMS } from './nav-items'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useApplyUserTheme } from '@/lib/data-hooks'
import { useAuth } from '@/lib/auth'
import { WelcomeTour } from './WelcomeTour'
import { useLocale } from '@/lib/locale'

export function AppShell({ children }: { children: ReactNode }) {
  useApplyUserTheme()
  const { user } = useAuth()
  const location = useLocation()
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()
  useLayoutEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [location.pathname])

  const currentPage = [...NAV_ITEMS].sort((a, b) => b.path.length - a.path.length).find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
  )
  useDocumentTitle(
    location.pathname === '/profile'
      ? t('Profile')
      : currentPage ? t(currentPage.label) : undefined
  )

  return (
    <TooltipProvider delayDuration={150}>
      <div className="min-h-screen bg-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
        >
          {t('Skip to main content')}
        </a>

        <CommandPalette />

        <div className="flex min-h-screen flex-col">
          <Topbar />
          <main id="main-content" className="mx-auto min-h-[calc(100vh-8rem)] w-full max-w-[1500px] flex-1 overflow-y-auto px-6 py-8 pb-32 sm:px-10 sm:py-10 lg:px-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.995 }}
                transition={{ duration: reduceMotion ? 0.12 : 0.36, ease: 'easeOut' }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
            <footer className="mx-auto mt-12 flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-text-muted">
              <span>© 2026 IT Career Roadmap by Javi Dev</span>
              {user && <WelcomeTour key={user.id} userId={user.id} />}
            </footer>
          </main>
        </div>
        <BottomNav />
      </div>
    </TooltipProvider>
  )
}
