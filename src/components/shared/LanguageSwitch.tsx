import { useLocale } from '@/lib/locale'

export function LanguageSwitch() {
  const { language, setLanguage } = useLocale()
  return <div role="group" aria-label={language === 'en' ? 'Language' : 'Idioma'} className="flex h-9 items-center rounded-lg border border-border bg-surface-raised p-0.5 text-[10px] font-semibold">
    {(['en', 'es'] as const).map((locale) => <button key={locale} type="button" aria-pressed={language === locale} onClick={() => setLanguage(locale)} className={`rounded-md px-2 py-1 pointer-coarse:self-stretch pointer-coarse:px-3 transition-colors ${language === locale ? 'bg-accent-soft text-accent' : 'text-text-muted hover:text-text-primary'}`}>{locale.toUpperCase()}</button>)}
  </div>
}
