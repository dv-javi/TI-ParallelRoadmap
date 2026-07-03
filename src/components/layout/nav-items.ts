import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  BookOpenCheck,
  FlaskConical,
  FolderKanban,
  Award,
  CalendarClock,
  Briefcase,
  Library,
  NotebookPen,
  Settings,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  /** Keyboard shortcut hint shown on hover / used by the command palette. */
  shortcut?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, shortcut: 'G D' },
  { label: 'Learning Tracker', path: '/learning-tracker', icon: BookOpenCheck, shortcut: 'G L' },
  { label: 'Labs', path: '/labs', icon: FlaskConical, shortcut: 'G A' },
  { label: 'Projects', path: '/projects', icon: FolderKanban, shortcut: 'G P' },
  { label: 'Certifications', path: '/certifications', icon: Award, shortcut: 'G C' },
  { label: 'Planner', path: '/planner', icon: CalendarClock, shortcut: 'G N' },
  { label: 'Job Tracker', path: '/job-tracker', icon: Briefcase, shortcut: 'G J' },
  { label: 'Resources', path: '/resources', icon: Library, shortcut: 'G R' },
  { label: 'Notes', path: '/notes', icon: NotebookPen, shortcut: 'G T' },
  { label: 'Settings', path: '/settings', icon: Settings, shortcut: 'G S' },
]

// Profile page (accessible via avatar click in topbar, not in main sidebar)
export const PROFILE_NAV: NavItem = { label: 'Profile', path: '/profile', icon: LayoutDashboard }
