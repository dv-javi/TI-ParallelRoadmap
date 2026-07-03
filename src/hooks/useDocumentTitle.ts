import { useEffect } from 'react'
import { ROADMAP_META } from '@/data/roadmap-meta'

const BASE = ROADMAP_META.title

/** Sets document.title and restores the base title on unmount. */
export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${BASE}` : BASE
    return () => {
      document.title = BASE
    }
  }, [pageTitle])
}
