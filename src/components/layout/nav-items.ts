import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  BookOpenCheck,
  BookOpenText,
  FlaskConical,
  FolderKanban,
  Award,
  Library,
  NotebookPen,
  Settings,
  UserRound,
  Trophy,
  Languages,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  group: 'Learning' | 'Build' | 'Career' | 'Account'
  /** Keyboard shortcut hint shown on hover / used by the command palette. */
  shortcut?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/', icon: LayoutDashboard, group: 'Learning', shortcut: 'G D' },
  { label: 'Learning Tracker', path: '/learning-tracker', icon: BookOpenCheck, group: 'Learning', shortcut: 'G L' },
  { label: 'English for IT', path: '/learning-tracker/english-for-it', icon: Languages, group: 'Learning', shortcut: 'G E' },
  { label: 'Learning Paths', path: '/learning-paths', icon: BookOpenText, group: 'Learning', shortcut: 'G M' },
  { label: 'Labs', path: '/labs', icon: FlaskConical, group: 'Learning', shortcut: 'G A' },
  { label: 'Projects', path: '/projects', icon: FolderKanban, group: 'Build', shortcut: 'G P' },
  { label: 'Resources', path: '/resources', icon: Library, group: 'Build', shortcut: 'G R' },
  { label: 'Notes', path: '/notes', icon: NotebookPen, group: 'Build', shortcut: 'G T' },
  { label: 'Certifications', path: '/certifications', icon: Award, group: 'Career', shortcut: 'G C' },
  { label: 'Leaderboard', path: '/leaderboard', icon: Trophy, group: 'Career', shortcut: 'G B' },
  { label: 'Profile', path: '/profile', icon: UserRound, group: 'Account' },
  { label: 'Settings', path: '/settings', icon: Settings, group: 'Account', shortcut: 'G S' },
]

// Profile page (accessible via avatar click in topbar, not in main sidebar)
export const PROFILE_NAV: NavItem = { label: 'Profile', path: '/profile', icon: UserRound, group: 'Account' }
