import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { CAREER_STAGES } from '@/data/career-stages'
import { cn } from '@/lib/utils'
import { useLocale } from '@/lib/locale'

interface CareerPathRailProps {
  activeStageIndex: number
  overallProgress: number
}

export function CareerPathRail({ activeStageIndex, overallProgress }: CareerPathRailProps) {
  const { t } = useLocale()
  const stageCount = CAREER_STAGES.length
  // Fill the rail proportionally to how far into the active stage we are,
  // using overall % as a smooth proxy so the line never looks "stuck".
  const fillPercent = Math.min(
    100,
    ((activeStageIndex + Math.min(overallProgress / 25, 1) - 1) / (stageCount - 1)) * 100
  )

  return (
    <div className="rounded-xl border border-border glass-card bg-surface p-6 shadow-card transition-all duration-200 ease-out hover:border-border-strong hover:shadow-card-hover">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
            {t('Career Path')}
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold text-text-primary">
            {CAREER_STAGES[activeStageIndex].label}
          </h2>
        </div>
        <span className="font-mono-tabular text-sm text-text-secondary">
            {t('Stage {current} / {total}').replace('{current}', String(activeStageIndex + 1)).replace('{total}', String(stageCount))}
        </span>
      </div>

      <div className="relative px-2">
        {/* Track */}
        <div className="absolute left-2 right-2 top-[15px] h-[3px] rounded-full bg-surface-raised" />
        {/* Fill */}
        <motion.div
          className="absolute left-2 top-[15px] h-[3px] rounded-full bg-gradient-progress"
          initial={{ width: 0 }}
          animate={{ width: `calc(${fillPercent}% - 1rem * ${fillPercent / 100})` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />

        <div className="relative flex justify-between">
          {CAREER_STAGES.map((stage, i) => {
            const isDone = i < activeStageIndex
            const isActive = i === activeStageIndex
            return (
              <div key={stage.id} className="flex flex-col items-center" style={{ width: 96 }}>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold',
                    isDone && 'border-success bg-success text-ink',
                    isActive && 'border-accent-hover bg-gradient-accent text-on-accent shadow-glow',
                    !isDone && !isActive && 'border-border-strong bg-surface-raised text-text-muted'
                  )}
                >
                  {isDone ? <Check size={14} strokeWidth={3} /> : i + 1}
                </motion.div>
                {isActive && (
                  <motion.span
                    className="absolute -bottom-1 h-2 w-2 rounded-full bg-accent-hover shadow-glow"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ top: 28 }}
                  />
                )}
                <span
                  className={cn(
                    'mt-2 text-center text-[11px] font-medium leading-tight',
                    isActive ? 'text-text-primary' : 'text-text-muted'
                  )}
                >
                  {stage.shortLabel}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
