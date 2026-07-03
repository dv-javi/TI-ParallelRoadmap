/**
 * UI-only Zustand store — NOT a source of truth for application data.
 *
 * Source of truth:
 *   • InsForge (PostgreSQL + RLS) — all business entities via React Query
 *   • React Context (`lib/auth.tsx`) — authenticated session
 *
 * This store is limited to browser-local UI preferences:
 *   • sidebar collapsed (desktop)
 *   • mobile navigation drawer open state (session-only, not persisted)
 *
 * Persisted to localStorage under `it-roadmap-ui` (sidebar collapsed only).
 * Legacy business-data keys are removed on boot by cleanup-legacy-storage.ts.
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  sidebarCollapsed: boolean
  mobileNavOpen: boolean
  toggleSidebar: () => void
  setMobileNavOpen: (open: boolean) => void
  toggleMobileNav: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      mobileNavOpen: false,
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
      toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
    }),
    {
      name: 'it-roadmap-ui',
      partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed }),
    }
  )
)
