import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, Trophy, Flame, BookOpenCheck, Zap, Pencil, LockKeyhole, Award } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { useUserProfile, useUserStats, type UserProfile } from '@/lib/data-hooks'
import { insforge } from '@/lib/insforge'
import { useQueryClient } from '@tanstack/react-query'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { levelFromXP } from '@/lib/stats'
import { Link } from 'react-router-dom'
import { ACCENT_THEMES, DEFAULT_ACCENT, applyAccent } from '@/lib/theme'
import { useLocale } from '@/lib/locale'

export function Profile() {
  const { t } = useLocale()
  const { user } = useAuth()
  const { data: stats } = useUserStats()
  const { data: profile, isLoading: profileLoading, isError: profileError } = useUserProfile()
  const qc = useQueryClient()
  const fileInput = useRef<HTMLInputElement>(null)

  const [displayName, setDisplayName] = useState(
    (user?.profile?.name as string | undefined) ?? ''
  )
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [accent, setAccent] = useState<string>(DEFAULT_ACCENT)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarBusy, setAvatarBusy] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (profile?.display_name) setDisplayName(profile.display_name)
    const color = profile?.accent_color ?? DEFAULT_ACCENT
    setAccent(color)
    applyAccent(color)
  }, [profile?.display_name, profile?.accent_color])

  useEffect(() => () => { if (avatarPreview) URL.revokeObjectURL(avatarPreview) }, [avatarPreview])

  const xp      = stats?.total_xp ?? 0
  const lvl     = levelFromXP(xp)
  const pct     = Math.round((lvl.xpIntoLevel / lvl.xpForNextLevel) * 100)
  const emptyProfile: UserProfile = { id: user?.id ?? '', display_name: (user?.profile?.name as string | undefined) ?? '', avatar_url: null, avatar_key: null, accent_color: DEFAULT_ACCENT }
  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    setMessage('')
    try {
      const { data, error } = await insforge.database.from('user_profiles')
        .update({ display_name: displayName.trim(), updated_at: new Date().toISOString() }).eq('id', user.id).select('id').maybeSingle()
      if (error) throw new Error(error.message)
      if (!data) throw new Error('Profile record is missing.')
      await qc.invalidateQueries({ queryKey: ['profile', user.id] })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (error) {
      setMessage(`Could not save your name: ${error instanceof Error ? error.message : 'Network error.'}`)
    } finally { setSaving(false) }
  }

  const selectAvatar = async (file?: File) => {
    setMessage('')
    setAvatarFile(null)
    if (avatarPreview) URL.revokeObjectURL(avatarPreview)
    setAvatarPreview(null)
    if (!file) return
    const signatures: Record<string, (bytes: Uint8Array) => boolean> = {
      'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
      'image/png': (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a,
      'image/webp': (b) => String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP',
    }
    if (file.size > 5 * 1024 * 1024 || !signatures[file.type]) {
      setMessage('Choose a JPEG, PNG or WebP image under 5 MB.'); return
    }
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer())
    if (!signatures[file.type](bytes)) { setMessage('The file content does not match its image type.'); return }
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  const saveAvatar = async () => {
    if (!user || !avatarFile) return
    setAvatarBusy(true); setMessage('Uploading your picture…')
    const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[avatarFile.type]
    const key = `${user.id}/${crypto.randomUUID()}.${ext}`
    const oldKey = profile?.avatar_key
    let uploadedKey: string | null = null
    try {
      const uploaded = await insforge.storage.from('profile-avatars').upload(key, avatarFile)
      if (uploaded.error || !uploaded.data) throw new Error(uploaded.error?.message ?? 'No upload response.')
      uploadedKey = uploaded.data.key
      const updated = await insforge.database.from('user_profiles')
        .update({ avatar_url: uploaded.data.url, avatar_key: uploaded.data.key, updated_at: new Date().toISOString() })
        .eq('id', user.id).select('id').maybeSingle()
      if (updated.error || !updated.data) throw new Error(updated.error?.message ?? 'Profile not found.')
      if (oldKey) {
        const removed = await insforge.storage.from('profile-avatars').remove(oldKey).catch(() => ({ error: { message: 'Network error.' } }))
        setMessage(removed.error ? 'Picture saved. The previous file could not be removed; contact support to clean it up.' : 'Picture saved.')
      } else setMessage('Picture saved.')
      setAvatarFile(null); setAvatarPreview(null)
      await qc.invalidateQueries({ queryKey: ['profile', user.id] })
    } catch (error) {
      if (uploadedKey) await insforge.storage.from('profile-avatars').remove(uploadedKey).catch(() => undefined)
      setMessage(`Picture could not be saved: ${error instanceof Error ? error.message : 'Network error.'}`)
    } finally { setAvatarBusy(false) }
  }


  const saveAccent = async (color: string) => {
    if (!user) return
    const previous = profile?.accent_color ?? DEFAULT_ACCENT
    setAccent(color); applyAccent(color); setMessage('')
    try {
      const { data, error } = await insforge.database.from('user_profiles')
        .update({ accent_color: color, updated_at: new Date().toISOString() }).eq('id', user.id).select('id').maybeSingle()
      if (error) throw new Error(error.message)
      if (!data) throw new Error('Profile record is missing.')
      await qc.invalidateQueries({ queryKey: ['profile', user.id] })
    } catch (error) {
      setAccent(previous); applyAccent(previous)
      setMessage(`Theme could not be saved: ${error instanceof Error ? error.message : 'Network error.'}`)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-6xl flex-col gap-7 px-6 sm:px-10"
    >
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">{t("Profile")}</h1>
        <p className="mt-1 text-sm text-text-secondary">{t("Your account and career progress.")}</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.9fr)]">
      <div className="flex flex-col gap-7 p-2 sm:p-4">

      {/* Profile identity, editing controls, and earned milestones */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <div className="group/avatar relative">
            <UserAvatar className="h-20 w-20 avatar-glow" name={displayName || (user?.profile?.name as string | undefined)} src={avatarPreview ?? (profile ? profile.avatar_display_url : (user?.profile?.avatar_url as string | undefined))} />
            <button type="button" onClick={() => fileInput.current?.click()} disabled={avatarBusy} aria-label={t("Change profile picture")} className="absolute inset-0 flex items-center justify-center rounded-full bg-black/0 text-white opacity-0 transition hover:bg-black/60 hover:opacity-100 focus-visible:opacity-100 group-hover/avatar:opacity-100"><Camera size={20} /></button>
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-accent-soft text-[10px] font-bold text-accent-strong">
              {lvl.level}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">{editingName ? <><Input id="profile-display-name" autoFocus value={displayName} onChange={(event) => setDisplayName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { void handleSave().then(() => setEditingName(false)) } if (event.key === 'Escape') setEditingName(false) }} className="h-8 max-w-xs px-2 text-base font-semibold" /><Button size="sm" onClick={() => void handleSave().then(() => setEditingName(false))} disabled={saving}><Save size={13}/>{saved ? 'Saved' : 'Save'}</Button></> : <><p className="font-display text-lg font-semibold text-text-primary truncate">{displayName || 'Your Name'}</p><button type="button" onClick={() => setEditingName(true)} aria-label={t("Edit display name")} className="text-text-muted transition hover:text-white"><Pencil size={14} /></button></>}</div>
            <p className="text-sm text-text-muted">{user?.email ?? ''}</p>

            {/* Level progress */}
            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-display font-semibold text-text-primary">{t("Level")}{' '}{lvl.level}</span>
                <span className="font-mono-tabular text-text-muted">
                  {lvl.xpIntoLevel} / {lvl.xpForNextLevel} {t("XP")}</span>
              </div>
              <Progress value={pct} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">{[{ name: 'Primeros pasos', xp: 0 }, { name: 'Aprendiz', xp: 150 }, { name: 'Explorador', xp: 500 }, { name: 'Defensor', xp: 1500 }].map((badge) => { const earned = xp >= badge.xp; return <span key={badge.name} title={earned ? `Desbloqueado · ${badge.xp} XP` : `Se desbloquea con ${badge.xp} XP`} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] ${earned ? 'border-white/25 text-white' : 'border-white/10 text-neutral-600'}`}><Award size={11} />{badge.name}{!earned && <LockKeyhole size={10} />}</span> })}</div>
          </div>
                    <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => { void selectAvatar(event.target.files?.[0]); event.target.value = '' }} aria-label={t("Choose profile picture")} />{avatarFile && <div className="mt-3 flex items-center gap-2"><span className="text-xs text-text-muted">{t("New photo selected")}</span><Button size="sm" onClick={() => void saveAvatar()} disabled={avatarBusy}><Save size={13}/>{avatarBusy ? 'Saving…' : 'Save photo'}</Button></div>}{(message || profileError) && <p role={profileError ? 'alert' : 'status'} className="mt-2 text-xs text-text-secondary">{profileError ? 'Profile could not load. Retry the page.' : message}</p>}
        </div>
      </Card>

      {/* Stats summary */}
      <Card>
        <CardHeader><CardTitle>{t("Evaluación de nivel")}</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-xl text-sm text-text-secondary">{t("Revisa tu punto de partida y actualiza la recomendación de aprendizaje cuando hayas avanzado.")}</p>
          <Link to="/onboarding?retake=1" className="inline-flex h-9 items-center justify-center rounded-md bg-gradient-accent px-4 text-sm font-medium text-on-accent transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60">{t("Repetir evaluación")}</Link>
        </CardContent>
      </Card>

      {/* Stats summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Zap,          label: 'Total XP',       value: xp,                             color: 'var(--color-accent)'  },
          { icon: Flame,        label: 'Current Streak', value: `${stats?.current_streak ?? 0}d`, color: 'var(--color-danger)'  },
          { icon: Trophy,       label: 'Longest Streak', value: `${stats?.longest_streak ?? 0}d`, color: 'var(--color-warning)' },
          { icon: BookOpenCheck,label: 'Topics Done',    value: stats?.topics_completed ?? 0,    color: 'var(--color-success)' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label}
            className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface p-4 text-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)` }}>
              <Icon size={16} style={{ color }} />
            </div>
            <p className="font-mono-tabular text-xl font-bold text-text-primary">{value}</p>
            <p className="text-xs text-text-muted">{label}</p>
          </div>
        ))}
      </div>

      </div>
      <div className="flex flex-col gap-7 p-2 sm:p-4">
      <Card>
        <CardHeader><CardTitle>{t("Appearance")}</CardTitle><p className="text-xs text-text-muted">{t("Choose the accent used throughout your learning workspace.")}</p></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Accent color">
            {ACCENT_THEMES.map((theme) => <button key={theme.color} type="button" aria-pressed={accent === theme.color} aria-label={`${theme.name} accent`} title={theme.name}
              onClick={() => void saveAccent(theme.color)} className="h-10 w-10 rounded-full border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
              style={{ backgroundColor: theme.color, borderColor: accent === theme.color ? 'var(--color-accent)' : 'transparent' }} />)}
          </div>
          <div aria-label="Vista previa del tema" className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#050505]">
            <svg viewBox="0 0 1068 558" className="block h-auto w-full" role="img" aria-label="Vista previa oscura del espacio de aprendizaje con el color de acento seleccionado">
              <defs><linearGradient id="themeHero" x2="1" y2="1"><stop stopColor="#171717"/><stop offset="1" stopColor="#080808"/></linearGradient></defs>
              <rect width="1068" height="558" fill="#050505"/><defs><filter id="profileAccentGlow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="9" result="blur"/><feFlood floodColor={accent} floodOpacity="0.6" result="color"/><feComposite in="color" in2="blur" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
              <rect x="34" y="16" width="1000" height="56" rx="28" fill="#050505" stroke="#292929" strokeWidth="2"/><rect x="67" y="23" width="64" height="44" rx="16" fill="#343434" stroke={accent} strokeOpacity="0.55" strokeWidth="2" filter="url(#profileAccentGlow)"/><rect x="148" y="36" width="160" height="16" rx="8" fill="#343434"/><rect x="645" y="36" width="96" height="16" rx="8" fill="#292929"/><rect x="758" y="26" width="158" height="42" rx="21" fill="#242424"/><circle cx="944" cy="47" r="12" fill="#292929"/><circle cx="944" cy="47" r="4" fill={accent} filter="url(#profileAccentGlow)"/><circle cx="984" cy="47" r="12" fill="#292929"/>
              <g transform="translate(204 140)"><rect y="-6" width="198" height="18" rx="9" fill="#303030"/><rect y="22" width="158" height="16" rx="8" fill="#222"/><rect x="578" y="8" width="80" height="18" rx="9" fill="#222"/>
                <rect y="48" width="658" height="128" rx="30" fill="url(#themeHero)" stroke="#292929" strokeWidth="3"/><rect x="622" y="62" width="8" height="100" rx="4" fill={accent} opacity="0.35" filter="url(#profileAccentGlow)"/><circle cx="452" cy="104" r="114" fill="none" stroke="#ffffff08" strokeWidth="58"/><circle cx="452" cy="104" r="110" fill="none" stroke="#ffffff15" strokeWidth="8"/><rect x="34" y="72" width="196" height="16" rx="8" fill="#343434"/><rect x="34" y="101" width="312" height="24" rx="12" fill="#414141"/><rect x="34" y="130" width="184" height="10" rx="5" fill="#282828"/><rect x="34" y="148" width="86" height="20" rx="10" fill={accent} filter="url(#profileAccentGlow)"/>
                {[0,1,2,3].map(i=><g key={i} transform={`translate(${i*168} 194)`}><rect width="152" height="54" rx="27" fill="#080808" stroke="#282828" strokeWidth="2"/><circle cx="46" cy="27" r="22" fill="#343434"/><rect x="80" y="17" width="50" height="9" rx="4.5" fill="#444"/><rect x="80" y="30" width="38" height="6" rx="3" fill="#292929"/></g>)}
                <rect y="266" width="92" height="16" rx="8" fill="#303030"/><rect y="266" width="34" height="16" rx="8" fill={accent} filter="url(#profileAccentGlow)"/><rect x="602" y="266" width="56" height="16" rx="8" fill={accent} filter="url(#profileAccentGlow)"/>
                {[0,1,2,3].map(i=><g key={i} transform={`translate(${i*168} 296)`}><rect width="152" height="68" rx="28" fill="#0c0c0c" stroke={i===0?accent:"#292929"} strokeOpacity={i===0?"0.55":"1"} strokeWidth="2"/><rect x="16" y="16" width={i===1?102:88} height="10" rx="5" fill="#414141"/><rect x="16" y="34" width={i===2?112:96} height="8" rx="4" fill="#303030"/><rect x="16" y="49" width={i===0?72:84} height="6" rx="3" fill={i===0?accent:"#242424"} opacity={i===0?"0.65":"1"}/></g>)}
              </g>
              <rect x="314" y="510" width="436" height="48" rx="24" fill="#030303" stroke="#252525" strokeWidth="2"/>{Array.from({length:8},(_,i)=><circle key={i} cx={364+i*50} cy="534" r="8" fill={i===0?accent:'#333333'} filter={i===0?'url(#profileAccentGlow)':undefined}/>)}
            </svg>
          </div>

          {profileLoading && <p role="status" className="text-xs text-text-muted">{t("Showing white until your saved appearance loads.")}</p>}
        </CardContent>
      </Card>

      </div>
      </div>
    </motion.div>
  )
}
