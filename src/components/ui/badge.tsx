import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium font-mono-tabular whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-surface-raised text-text-secondary border-border',
        success: 'bg-success-soft text-success border-success/30',
        warning: 'bg-warning-soft text-warning border-warning/30',
        danger: 'bg-danger-soft text-danger border-danger/30',
        info: 'bg-info-soft text-info border-info/30',
        accent: 'bg-accent-soft text-accent-strong border-accent/30',
        outline: 'bg-transparent text-text-secondary border-border-strong',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

/** Renders a badge with an explicit hex/CSS-color dot — used for category tags. */
export function ColorBadge({
  color,
  label,
  className,
}: {
  color: string
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        className
      )}
      style={{
        color,
        borderColor: `color-mix(in oklab, ${color} 35%, transparent)`,
        backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  )
}
