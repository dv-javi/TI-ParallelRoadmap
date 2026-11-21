import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'
import type { WeekPoint, CategoryCompletionPoint, LearningProgressPoint } from '@/lib/stats'
import { CATEGORIES } from '@/types'

const axisStyle = { fontSize: 11, fill: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }

function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean
  payload?: { value: number; name: string }[]
  label?: string
  formatter?: (value: number) => string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-border-strong bg-surface-raised px-3 py-2 text-xs shadow-card">
      {label && <p className="mb-1 font-medium text-text-secondary">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} className="font-mono-tabular text-text-primary">
          {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

export function LearningProgressChart({ data }: { data: LearningProgressPoint[] }) {
  if (data.length === 0) {
    return <EmptyChartState message="Complete topics to see your progress curve here." />
  }
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent-hover)" stopOpacity={0.4} />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="progressStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--color-accent-secondary)" />
            <stop offset="50%" stopColor="var(--color-accent)" />
            <stop offset="100%" stopColor="var(--color-accent-hover)" />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="date" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip
          content={<ChartTooltip formatter={(v) => `${v} topics completed`} />}
          cursor={{ stroke: 'var(--color-border-strong)' }}
        />
        <Area
          type="monotone"
          dataKey="cumulative"
          stroke="url(#progressStroke)"
          strokeWidth={2}
          fill="url(#progressFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function HoursPerWeekChart({ data }: { data: WeekPoint[] }) {
  if (!data.some((point) => point.hours > 0)) {
    return <EmptyChartState message="Log a focus session or complete a lesson to see study time here." />
  }
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="hoursBarFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent-hover)" />
            <stop offset="100%" stopColor="var(--color-accent-secondary)" />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="week" tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(w) => `W${w}`} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip
          content={<ChartTooltip formatter={(v) => `${v}h studied`} />}
          cursor={{ fill: 'var(--color-surface-hover)' }}
        />
        <Bar dataKey="hours" fill="url(#hoursBarFill)" radius={[4, 4, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function CategoryCompletionChart({ data }: { data: CategoryCompletionPoint[] }) {
  if (!data.some((point) => point.completed > 0)) {
    return <EmptyChartState message="Complete a lesson to see progress by subject." />
  }
  const sorted = [...data].sort((a, b) => b.total - a.total)
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={sorted}
        layout="vertical"
        margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        barCategoryGap={10}
      >
        <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={axisStyle} axisLine={false} tickLine={false} unit="%" />
        <YAxis
          type="category"
          dataKey="label"
          width={150}
          tick={{ ...axisStyle, fontFamily: 'var(--font-sans)' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          content={<ChartTooltip formatter={(v) => `${v}% complete`} />}
          cursor={{ fill: 'var(--color-surface-hover)' }}
        />
        <Bar dataKey="percent" radius={[0, 4, 4, 0]} maxBarSize={14}>
          {sorted.map((entry) => (
            <Cell key={entry.category} fill={`var(${CATEGORIES[entry.category].colorVar})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

function EmptyChartState({ message }: { message: string }) {
  return (
    <div className="flex h-[220px] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-center">
      <p className="text-sm text-text-muted">{message}</p>
    </div>
  )
}
