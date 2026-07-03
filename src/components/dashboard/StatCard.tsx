import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  suffix?: string
  sublabel?: string
  progress?: number // 0-100, renders a thin bar
  accentVar?: string // e.g. 'var(--color-success)'
  delay?: number
}

export function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  sublabel,
  progress,
  accentVar = 'var(--color-accent)',
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: 'easeOut' }}
    >
      <Card className="h-full p-4 transition-colors hover:border-border-strong">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
            {label}
          </span>
          <div
            className="flex h-7 w-7 items-center justify-center rounded-md"
            style={{ backgroundColor: `color-mix(in oklab, ${accentVar} 16%, transparent)` }}
          >
            <Icon size={14} style={{ color: accentVar }} />
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-1">
          <span className="font-mono-tabular text-2xl font-semibold text-text-primary">
            {value}
          </span>
          {suffix && <span className="text-sm text-text-muted">{suffix}</span>}
        </div>

        {sublabel && <p className="mt-0.5 text-xs text-text-muted">{sublabel}</p>}

        {typeof progress === 'number' && (
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              transition={{ duration: 0.6, delay: delay + 0.1, ease: 'easeOut' }}
              className={cn('h-full rounded-full')}
              style={{ backgroundColor: accentVar }}
            />
          </div>
        )}
      </Card>
    </motion.div>
  )
}
