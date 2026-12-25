import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { NAV_ITEMS } from './nav-items'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useAuth } from '@/lib/auth'
import { useUserProfile } from '@/lib/data-hooks'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { cn } from '@/lib/utils'
import { useLocale } from '@/lib/locale'

const DOCK_PATHS = NAV_ITEMS.filter((item) => item.path !== '/profile')
// Phones can't fit every icon in the dock; these move into the profile menu below the sm breakpoint.
const PHONE_MENU_PATHS = new Set(['/notes', '/certifications', '/leaderboard', '/settings'])
const PHONE_MENU_ITEMS = DOCK_PATHS.filter((item) => PHONE_MENU_PATHS.has(item.path))

export function BottomNav() {
  const [profileOpen, setProfileOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const dockRef = useRef<HTMLDivElement>(null)
  const profileButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const { t } = useLocale()
  const { user, signOut } = useAuth()
  const { data: userProfile } = useUserProfile()
  const profileName = userProfile?.display_name ?? (user?.user_metadata?.name as string | undefined) ?? 'Javi'

  useEffect(() => {
    if (!profileOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (!dockRef.current?.contains(event.target as Node)) setProfileOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        profileButtonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [profileOpen])

  return (
    <>
      <nav aria-label="Navegación principal" className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2">
        <div ref={dockRef} className="relative max-w-[96vw]">
          <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-[#29292d] bg-black/80 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1.5 sm:px-2">
          {DOCK_PATHS.map((item, index) => {
            const Icon = item.icon
            const active = item.path === '/' ? location.pathname === '/' : location.pathname === item.path || (item.path === '/learning-tracker' && location.pathname.startsWith('/learning-tracker/'))
            const groupBreak = index > 0 && DOCK_PATHS[index - 1].group !== item.group
            return <span key={item.path} className={cn('shrink-0 items-center gap-1 sm:gap-1.5', PHONE_MENU_PATHS.has(item.path) ? 'hidden sm:flex' : 'flex')}>
              {groupBreak && <span aria-hidden className="mx-0.5 h-6 w-px bg-[#303035] sm:mx-1" />}
              <Tooltip>
                <TooltipTrigger asChild>
                  <NavLink to={item.path} end={item.path === '/' || item.path === '/learning-tracker'} aria-label={t(item.label)} aria-current={active ? 'page' : undefined}
                    className={cn('flex h-9 w-9 items-center justify-center rounded-full text-[#a5a5ae] transition-all duration-200 hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:h-10 sm:w-10', active && 'bg-accent-soft text-accent shadow-[0_0_18px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] ring-1 ring-accent/30')}>
                    <Icon size={18} strokeWidth={active ? 2.25 : 1.9} aria-hidden />
                  </NavLink>
                </TooltipTrigger>
                <TooltipContent side="top">{t(item.label)}</TooltipContent>
              </Tooltip>
            </span>
          })}
          <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-[#303035] sm:mx-1" />
          <Tooltip>
            <TooltipTrigger asChild>
              <button ref={profileButtonRef} type="button" aria-label={`Menú de perfil: ${profileName}`} aria-haspopup="menu" aria-expanded={profileOpen} onClick={() => setProfileOpen((open) => !open)}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-full px-1.5 text-sm text-[#e4e4e7] transition-colors hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:h-10 sm:gap-2 sm:px-2">
                <UserAvatar name={profileName} src={userProfile?.avatar_display_url} className="h-7 w-7 border border-white/15 sm:h-8 sm:w-8" />
                <span className="hidden max-w-16 truncate sm:inline">{profileName.split(' ')[0]}</span>
                <ChevronDown size={13} className="hidden text-[#a5a5ae] sm:block" aria-hidden />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">{t('Profile')}</TooltipContent>
          </Tooltip>
          </div>
          {profileOpen && <div role="menu" aria-label={t('Profile options')} className="absolute bottom-[calc(100%+0.6rem)] right-0 z-50 w-48 rounded-2xl border border-[#303035] bg-black p-2 shadow-[0_16px_40px_rgba(0,0,0,0.65)] animate-in fade-in-0 slide-in-from-bottom-2 duration-150">
            {PHONE_MENU_ITEMS.map(({ path, label, icon: Icon }) => <Link key={path} role="menuitem" to={path} onClick={() => setProfileOpen(false)} aria-current={location.pathname === path ? 'page' : undefined} className="flex min-h-11 items-center gap-3 rounded-lg px-2.5 text-sm text-[#e4e4e7] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 aria-[current=page]:text-accent sm:hidden"><Icon size={16} aria-hidden />{t(label)}</Link>)}
            <div aria-hidden className="my-1 h-px bg-[#303035] sm:hidden" />
            <Link role="menuitem" to="/profile" onClick={() => setProfileOpen(false)} className="flex min-h-10 items-center gap-3 rounded-lg px-2.5 text-sm text-[#e4e4e7] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"><UserRound size={16} aria-hidden />{t('Profile')}</Link>
            <button role="menuitem" type="button" disabled={signingOut} onClick={async () => { setSigningOut(true); try { await signOut(); setProfileOpen(false) } finally { setSigningOut(false) } }} className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 text-left text-sm text-[#e4e4e7] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:opacity-50"><LogOut size={16} aria-hidden />{t(signingOut ? 'Logging out…' : 'Log out')}</button>
          </div>}
        </div>
      </nav>
    </>
  )
}
