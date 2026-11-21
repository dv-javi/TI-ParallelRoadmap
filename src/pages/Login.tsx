import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpenCheck, FlaskConical, Target, LoaderCircle, Terminal } from 'lucide-react'
import { FaApple, FaDiscord, FaGoogle } from 'react-icons/fa'
import { GuestGuard, useAuth } from '@/lib/auth'
import { ROADMAP_META } from '@/data/roadmap-meta'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { LanguageSwitch } from '@/components/shared/LanguageSwitch'
import { useLocale } from '@/lib/locale'

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  oauth_init_failed: 'Could not start sign-in. Try again or use another provider.',
  exchange_failed: 'Sign-in could not be completed. Please try again.',
  missing_verifier: 'Your sign-in session expired. Please try again.',
  missing_code: 'Sign-in was interrupted. Please try again.',
  invalid_provider: 'That sign-in provider is not supported.',
}

export function Login() {
  const { t } = useLocale()
  const { signInWithGoogle, signInWithApple, signInWithDiscord, isLoading, authError } = useAuth()
  const [searchParams] = useSearchParams()
  const [actionError, setActionError] = useState<string | null>(null)
  const [pendingProvider, setPendingProvider] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()
  useDocumentTitle('Sign in')

  const providers = [
    { name: 'Google', icon: FaGoogle, signIn: signInWithGoogle },
    { name: 'Apple', icon: FaApple, signIn: signInWithApple },
    { name: 'Discord', icon: FaDiscord, signIn: signInWithDiscord },
  ]
  const errorCode = searchParams.get('error')
  const displayError = actionError ?? (errorCode ? OAUTH_ERROR_MESSAGES[errorCode] ?? 'Sign-in failed. Please try again.' : authError)

  async function startSignIn(name: string, signIn: () => Promise<void>) {
    setActionError(null)
    setPendingProvider(name)
    try {
      await signIn()
    } catch (error) {
      const message = error && typeof error === 'object' && 'message' in error ? error.message : null
      setActionError(typeof message === 'string' ? message : `${name} sign-in failed. Please try again.`)
      setPendingProvider(null)
    }
  }

  return (
    <GuestGuard>
      <main className="login-studio relative isolate flex min-h-svh flex-col overflow-hidden bg-black px-6 text-white sm:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="studio-light absolute inset-0" /><div className="tech-plane" />
          <div className="tech-orbit"><span /></div><div className="tech-orbit tech-orbit-second"><span /></div>
          {Array.from({length: 14}, (_, i) => <i key={i} className="tech-spark" style={{left: `${(i * 37 + 11) % 100}%`, top: `${(i * 23 + 6) % 100}%`, animationDelay: `${-i * .8}s`}} />)}
        </div>
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-6 md:py-8"><span className="flex items-center gap-3 text-sm font-medium"><Terminal size={22} />{ROADMAP_META.title}</span><div className="flex items-center gap-4"><span className="hidden font-mono text-[10px] uppercase tracking-[.22em] text-neutral-500 sm:block">{t('Learn / Practice / Become')}</span><LanguageSwitch /></div></header>
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-10 py-6 md:flex-row md:items-center md:gap-16 md:py-12">
          <motion.section className="min-w-0 flex-1" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-2 font-mono text-[10px] uppercase tracking-[.18em]"><span className="tech-status size-1.5 rounded-full bg-white" />{t('A practical path into IT')}</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{t('Build skills.')}<br /><span className="tech-title">{t('Prove what')}<br />{t('you can do.')}</span></h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-neutral-400">{t('De los fundamentos a la práctica profesional. Aprende a tu ritmo, resuelve retos y construye una carrera con habilidades que puedes demostrar.')}</p>
            <ol className="mt-8 hidden space-y-5 md:block">{[
              {icon: BookOpenCheck, title: 'Aprende los fundamentos', detail: 'Una ruta clara, desde tu primer concepto.'},
              {icon: FlaskConical, title: 'Practica con propósito', detail: 'Convierte cada lección en experiencia.'},
              {icon: Target, title: 'Haz visible tu progreso', detail: 'Cada paso te acerca a tu siguiente objetivo.'},
            ].map(({icon: Icon, title, detail}, i) => <motion.li key={title} initial={reduceMotion ? false : {opacity: 0, x: -16}} animate={{opacity: 1, x: 0}} transition={{delay: .3 + i * .14, duration: .5}} className="tech-step group relative flex items-center gap-4"><span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/60 transition-colors group-hover:border-white/60"><Icon size={18} /></span><span><span className="block text-sm font-medium">{t(title)}</span><span className="mt-1 block text-xs text-neutral-500">{t(detail)}</span></span></motion.li>)}</ol>
            <div className="mt-8 hidden flex-wrap gap-5 border-t border-white/10 pt-5 font-mono text-[10px] text-neutral-500 md:flex"><span>{t('5 NIVELES')}</span><span>{t('APRENDIZAJE GUIADO')}</span><span>{t('PRÁCTICA REAL')}</span></div>
          </motion.section>
          <motion.section aria-labelledby="sign-in-title" className="w-full md:w-[40%] md:shrink-0" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .8 }}>
            <p className="mb-5 font-mono text-xs uppercase tracking-[.2em] text-neutral-500">{t('Acceso a tu espacio')}</p><h2 id="sign-in-title" className="text-2xl font-semibold tracking-tight">{t('Tu siguiente capítulo.')}</h2><p className="mt-3 text-sm leading-6 text-neutral-400">{t('Entra o crea tu cuenta con una de estas opciones.')}</p>
            {displayError && <p role="alert" className="mt-5 border-l-2 border-white bg-white/5 p-3 text-sm text-neutral-300">{displayError}</p>}
            <div className="mt-8 space-y-3">{providers.map(({name, icon: Icon, signIn}, index) => <motion.button key={name} type="button" onClick={() => void startSignIn(name, signIn)} disabled={isLoading || pendingProvider !== null} aria-busy={pendingProvider === name} initial={reduceMotion ? false : {opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{delay: .25 + index * .1}} whileTap={reduceMotion ? undefined : {scale: .98}} className="luxury-access group relative flex min-h-20 w-full items-center gap-4 px-4 py-3 text-left"><span className="luxury-emblem"><Icon size={20} aria-hidden="true" /></span><span className="flex-1"><span className="mb-1 block text-[9px] uppercase tracking-[.2em] text-neutral-500">{t('Continuar con')}</span><span className="block text-sm font-medium tracking-wide">{pendingProvider === name ? `${t('Conectando con')} ${name}…` : name}</span></span>{pendingProvider === name ? <LoaderCircle size={16} className="motion-safe:animate-spin" /> : <ArrowRight size={16} className="text-neutral-500 transition-transform group-hover:translate-x-1" />}</motion.button>)}</div>
            <p className="mt-6 text-xs leading-5 text-neutral-500">{t('Tu ruta, tus notas y tus avances. Todo en un mismo lugar.')}</p>
          </motion.section>
        </div>
        <footer className="mx-auto flex w-full max-w-6xl justify-between border-t border-white/10 py-6 text-xs text-neutral-600"><span>© {new Date().getFullYear()} IT Career Roadmap by Javi Dev</span><span>{t('Un paso a la vez.')}</span></footer>
      </main>
    </GuestGuard>
  )
}
