import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CircleHelp } from 'lucide-react'
import { useLocale } from '@/lib/locale'
import { PLAY_TOUR_EVENT } from '@/lib/play-tour'

const steps = [
  { title: 'Overview', text: 'Tu avance y la próxima lección, en un vistazo.', selector: '[data-tour="overview-page"]', to: '/' },
  { title: 'Rutas', text: 'Explora rutas y módulos a tu ritmo.', selector: '[data-tour="paths"]', to: '/learning-paths' },
  { title: 'Lecciones', text: 'Abre la siguiente lección desde aquí y aprende con práctica y recursos.', selector: '[data-tour="lesson"]', to: '/' },
  { title: 'Progreso', text: 'Tu avance se actualiza al completar lecciones y objetivos.', selector: '[data-tour="progress"]', to: '/' },
]

// shortcut: "seen" lives in this browser only, so a new device shows the tour once more; move to user_profiles if that matters.
const seenKey = (userId: string) => `it-roadmap-tour-seen:${userId}`
function hasSeenTour(userId: string): boolean {
  try { return localStorage.getItem(seenKey(userId)) !== null } catch { return false }
}

export function WelcomeTour({ userId }: { userId: string }) {
  const { t } = useLocale()
  const [step, setStep] = useState<number | null>(() => (hasSeenTour(userId) ? null : 0))
  // Mark as seen once it has been shown, so a reload never auto-opens it again.
  useEffect(() => {
    if (step === null) return
    try { localStorage.setItem(seenKey(userId), '1') } catch { /* Storage unavailable: tour may show again next visit. */ }
  }, [step, userId])
  const location = useLocation()
  const navigate = useNavigate()
  const [target, setTarget] = useState<DOMRect | null>(null)
  useEffect(() => {
    if (step === null) return
    const destination = steps[step].to
    if (location.pathname !== destination) { navigate(destination); setTarget(null); return }
    const timer = window.setTimeout(() => {
      const node = document.querySelector(steps[step].selector)
      node?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setTarget(node?.getBoundingClientRect() ?? null)
    }, 180)
    const update = () => { const node = document.querySelector(steps[step].selector); setTarget(node?.getBoundingClientRect() ?? null) }
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => { clearTimeout(timer); window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true) }
  }, [step, location.pathname, navigate])
  const close = () => setStep(null)
  const move = (next: number) => { setTarget(null); setStep(next); if (location.pathname !== steps[next].to) navigate(steps[next].to) }
  const moveRef = useRef(move)
  useEffect(() => { moveRef.current = move })
  useEffect(() => {
    const play = () => moveRef.current(0)
    document.addEventListener(PLAY_TOUR_EVENT, play)
    return () => document.removeEventListener(PLAY_TOUR_EVENT, play)
  }, [])
  const current = step === null ? null : steps[step]
  const overviewRect = step === 0 ? { left: Math.max(16, (window.innerWidth - Math.min(1176, window.innerWidth - 32)) / 2), top: Math.max(16, (window.innerHeight - Math.min(800, window.innerHeight - 32)) / 2), width: Math.min(1176, window.innerWidth - 32), height: Math.min(800, window.innerHeight - 32), right: Math.max(16, (window.innerWidth - Math.min(1176, window.innerWidth - 32)) / 2) + Math.min(1176, window.innerWidth - 32), bottom: Math.max(16, (window.innerHeight - Math.min(800, window.innerHeight - 32)) / 2) + Math.min(800, window.innerHeight - 32) } : null
  const focusRect = overviewRect ?? target
  const style = target ? { top: Math.min(Math.max(target.top + 16, 16), window.innerHeight - 220), left: Math.min(Math.max(target.right - 356, 16), window.innerWidth - 356) } : { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
  return <>
    <button type="button" onClick={() => move(0)} className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-white pointer-coarse:py-3"><CircleHelp size={14} />{t('Guía rápida')}</button>
    {step !== null && <div className="fixed inset-0 z-[100]" onClick={close}>
      {focusRect ? <>
        <div className="fixed inset-x-0 top-0 bg-black/78 backdrop-blur-[2px]" style={{height:Math.max(0,focusRect.top-12)}} />
        <div className="fixed inset-x-0 bottom-0 bg-black/78 backdrop-blur-[2px]" style={{top:focusRect.bottom+12}} />
        <div className="fixed left-0 bg-black/78 backdrop-blur-[2px]" style={{top:focusRect.top-12,height:focusRect.height+24,width:Math.max(0,focusRect.left-12)}} />
        <div className="fixed right-0 bg-black/78 backdrop-blur-[2px]" style={{top:focusRect.top-12,height:focusRect.height+24,left:focusRect.right+12}} />
        <div className="pointer-events-none fixed rounded-xl border border-white/80 shadow-[0_0_28px_#ffffff55]" style={{left:focusRect.left-12,top:focusRect.top-12,width:focusRect.width+24,height:focusRect.height+24}} />
      </> : <div className="fixed inset-0 bg-black/78 backdrop-blur-[2px]" />}
      <section role="dialog" aria-modal="true" aria-labelledby="tour-title" className="absolute w-[min(340px,calc(100vw-32px))] rounded-xl border border-white/20 bg-black p-5 text-white shadow-[0_16px_70px_#000]" style={style} onClick={(event) => event.stopPropagation()}>
        <div className="mb-4 flex gap-1" aria-label={`${t('Paso')} ${step+1} ${t('de')} ${steps.length}`}>{steps.map((_,i)=><span key={i} className={`h-0.5 flex-1 ${i<=step?'bg-white':'bg-white/20'}`} />)}</div>
        <p className="text-[9px] uppercase tracking-[.2em] text-neutral-500">{t('Paso')} {step+1} · {steps.length}</p><h2 id="tour-title" className="mt-1 text-lg">{t(current?.title ?? '')}</h2><p className="mt-2 text-sm leading-5 text-neutral-400">{t(current?.text ?? '')}</p>
        <div className="mt-5 flex items-center justify-between"><button onClick={close} className="text-xs text-neutral-500 hover:text-white">{t('Saltar')}</button><div className="flex items-center gap-3">{step>0&&<button onClick={()=>move(step-1)} aria-label={t('Anterior')} className="text-neutral-300"><ArrowLeft size={16}/></button>}{step<steps.length-1?<button onClick={()=>move(step+1)} className="flex items-center gap-1 text-sm">{t('Siguiente')} <ArrowRight size={14}/></button>:<Link to={current!.to} onClick={close} className="flex items-center gap-1 text-sm">{t('Listo')} <ArrowRight size={14}/></Link>}</div></div>
      </section>
    </div>}
  </>
}
