import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectItem } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { CATEGORY_LIST } from '@/types'
import type { Difficulty, ItemStatus, Priority } from '@/types'

export interface TrackerFilters {
  search: string
  category: string
  difficulty: Difficulty | ''
  priority: Priority | ''
  status: ItemStatus | ''
}

interface FilterBarProps {
  filters: TrackerFilters
  onChange: (filters: TrackerFilters) => void
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const set = <K extends keyof TrackerFilters>(key: K, value: TrackerFilters[K]) =>
    onChange({ ...filters, [key]: value })

  const hasActiveFilters =
    filters.search || filters.category || filters.difficulty || filters.priority || filters.status

  const reset = () =>
    onChange({ search: '', category: '', difficulty: '', priority: '', status: '' })

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search */}
      <div className="min-w-[220px] flex-1">
        <Input
          leftIcon={<Search size={14} />}
          placeholder="Search topics…"
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
        />
      </div>

      {/* Category */}
      <Select
        value={filters.category || undefined}
        onValueChange={(v) => set('category', v === '__all__' ? '' : v)}
        placeholder="Category"
        className="w-[170px]"
      >
        <SelectItem value="__all__">All Categories</SelectItem>
        {CATEGORY_LIST.map((c) => (
          <SelectItem key={c.id} value={c.id}>
            {c.label}
          </SelectItem>
        ))}
      </Select>

      {/* Difficulty */}
      <Select
        value={filters.difficulty || undefined}
        onValueChange={(v) => set('difficulty', (v === '__all__' ? '' : v) as Difficulty | '')}
        placeholder="Difficulty"
        className="w-[140px]"
      >
        <SelectItem value="__all__">All Levels</SelectItem>
        <SelectItem value="beginner">Beginner</SelectItem>
        <SelectItem value="intermediate">Intermediate</SelectItem>
        <SelectItem value="advanced">Advanced</SelectItem>
      </Select>

      {/* Priority */}
      <Select
        value={filters.priority || undefined}
        onValueChange={(v) => set('priority', (v === '__all__' ? '' : v) as Priority | '')}
        placeholder="Priority"
        className="w-[130px]"
      >
        <SelectItem value="__all__">All Priority</SelectItem>
        <SelectItem value="high">High</SelectItem>
        <SelectItem value="medium">Medium</SelectItem>
        <SelectItem value="low">Low</SelectItem>
      </Select>

      {/* Status */}
      <Select
        value={filters.status || undefined}
        onValueChange={(v) => set('status', (v === '__all__' ? '' : v) as ItemStatus | '')}
        placeholder="Status"
        className="w-[150px]"
      >
        <SelectItem value="__all__">All Statuses</SelectItem>
        <SelectItem value="not-started">Not Started</SelectItem>
        <SelectItem value="in-progress">In Progress</SelectItem>
        <SelectItem value="completed">Completed</SelectItem>
      </Select>

      {/* Clear */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={reset} className="gap-1 text-text-muted">
          <X size={13} />
          Clear
        </Button>
      )}
    </div>
  )
}
