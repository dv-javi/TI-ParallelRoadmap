import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, Trophy, Flame, BookOpenCheck, Zap } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { useUserStats } from '@/lib/data-hooks'
import { insforge } from '@/lib/insforge'
import { useQueryClient } from '@tanstack/react-query'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { levelFromXP } from '@/lib/stats'

export function Profile() {
  const { user, refreshUser } = useAuth()
  const { data: stats } = useUserStats()
  const qc = useQueryClient()

  const [displayName, setDisplayName] = useState(
    (user?.profile?.name as string | undefined) ?? ''
  )
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)

  const xp      = stats?.total_xp ?? 0
  const lvl     = levelFromXP(xp)
  const pct     = Math.round((lvl.xpIntoLevel / lvl.xpForNextLevel) * 100)
  const initials = displayName?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() ?? 'ME'

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    await insforge.database.rpc('upsert_user_profile', {
      p_user_id:    user.id,
      p_name:       displayName,
      p_avatar_url: (user?.profile?.avatar_url as string | undefined) ?? null,
    })
    await refreshUser()
    await qc.invalidateQueries()
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-2xl flex-col gap-5"
    >
      <div>
        <h1 className="font-display text-2xl font-semibold text-text-primary">Profile</h1>
        <p className="mt-1 text-sm text-text-secondary">Your account and career progress.</p>
      </div>

      {/* Avatar + level card */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <div className="relative">
            <Avatar className="h-20 w-20 avatar-glow">
              <AvatarImage src={(user?.profile?.avatar_url as string | undefined)} />
              <AvatarFallback className="text-xl">{initials}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-accent-soft text-[10px] font-bold text-accent-strong">
              {lvl.level}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-display text-lg font-semibold text-text-primary truncate">
              {displayName || 'Your Name'}
            </p>
            <p className="text-sm text-text-muted">{(user as any)?.email ?? ''}</p>

            {/* Level progress */}
            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-display font-semibold text-text-primary">Level {lvl.level}</span>
                <span className="font-mono-tabular text-text-muted">
                  {lvl.xpIntoLevel} / {lvl.xpForNextLevel} XP
                </span>
              </div>
              <Progress value={pct} />
            </div>
          </div>
        </div>
      </Card>

      {/* Edit name */}
      <Card>
        <CardHeader><CardTitle>Display Name</CardTitle></CardHeader>
        <CardContent className="flex gap-3">
          <Input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
            className="flex-1"
          />
          <Button onClick={handleSave} disabled={saving} className="gap-2 shrink-0">
            <Save size={14} />
            {saving ? 'Saving…' : saved ? 'Saved ✓' : 'Save'}
          </Button>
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

      {/* Avatar note */}
      <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-raised px-4 py-3 text-xs text-text-muted">
        <Camera size={14} className="shrink-0" />
        Your profile picture is pulled automatically from your Google or Apple account. To change it, update your Google/Apple profile photo.
      </div>
    </motion.div>
  )
}
