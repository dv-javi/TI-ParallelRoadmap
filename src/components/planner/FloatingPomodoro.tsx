import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { Grip, X } from 'lucide-react'
import { PomodoroTimer } from '@/pages/Planner'

type WindowGeometry = { left: number; top: number; width: number; height: number }
const STORAGE_KEY = 'it-roadmap-planner-window-v2'

function clampPosition(geometry: WindowGeometry): WindowGeometry {
  const width = Math.min(geometry.width, Math.max(280, window.innerWidth - 24))
  const height = Math.min(geometry.height, Math.max(340, window.innerHeight - 24))
  return {
    ...geometry,
    width,
    height,
    left: Math.max(12, Math.min(geometry.left, window.innerWidth - width - 12)),
    top: Math.max(12, Math.min(geometry.top, window.innerHeight - height - 12)),
  }
}

function loadGeometry(): WindowGeometry {
  const fallback = { left: window.innerWidth - 496, top: window.innerHeight - 324, width: 472, height: 300 }
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return clampPosition(saved ? { ...fallback, ...JSON.parse(saved) as Partial<WindowGeometry> } : fallback)
  } catch {
    return clampPosition(fallback)
  }
}

export function FloatingPomodoro({ topicId }: { topicId: string }) {
  const [open, setOpen] = useState(true)
  const [geometry, setGeometry] = useState(loadGeometry)
  const windowRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ x: number; y: number; left: number; top: number } | null>(null)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(geometry)) } catch { /* Position persistence is optional when browser storage is unavailable. */ }
  }, [geometry])

  useEffect(() => {
    const element = windowRef.current
    if (!element || !open) return
    const observer = new ResizeObserver(() => {
      const { width, height } = element.getBoundingClientRect()
      setGeometry((current) => Math.round(current.width) === Math.round(width) && Math.round(current.height) === Math.round(height)
        ? current
        : { ...current, width, height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [open])

  useEffect(() => {
    const resize = () => setGeometry((current) => clampPosition(current))
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  if (!open) return null

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = { x: event.clientX, y: event.clientY, left: geometry.left, top: geometry.top }
  }
  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    const origin = dragRef.current
    setGeometry((current) => clampPosition({ ...current, left: origin.left + event.clientX - origin.x, top: origin.top + event.clientY - origin.y }))
  }
  const stopDrag = () => { dragRef.current = null }

  return createPortal(
    <section ref={windowRef} role="dialog" aria-label="Planner de estudio" aria-modal="false"
      className="fixed z-[90] flex flex-col overflow-auto rounded-2xl border border-border bg-ink/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,.72)] backdrop-blur-2xl"
      style={{ left: geometry.left, top: geometry.top, width: geometry.width, height: geometry.height, minWidth: Math.min(420, window.innerWidth - 24), minHeight: Math.min(280, window.innerHeight - 24), maxWidth: 'calc(100vw - 24px)', maxHeight: 'calc(100dvh - 24px)', resize: 'both' }}>
      <div onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag}
        className="flex h-10 shrink-0 touch-none cursor-grab items-center justify-between gap-3 rounded-xl px-2 active:cursor-grabbing">
        <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-text-secondary"><Grip size={14} className="shrink-0 text-text-muted" /><span className="truncate">Focus planner</span></span>
        <button type="button" aria-label="Cerrar planner" onClick={() => setOpen(false)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><X size={15} /></button>
      </div>
      <div className="min-h-0 flex-1">
        <PomodoroTimer compact initialTopicId={topicId} />
      </div>
      <span className="pointer-events-none absolute bottom-1 right-1 text-[10px] text-text-muted/60" aria-hidden="true">↘</span>
    </section>,
    document.body,
  )
}
