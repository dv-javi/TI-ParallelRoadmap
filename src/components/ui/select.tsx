import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export const SelectRoot = SelectPrimitive.Root
export const SelectValue = SelectPrimitive.Value
export const SelectGroup = SelectPrimitive.Group

export function Select({
  children,
  placeholder,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root> & {
  placeholder?: string
  className?: string
}) {
  return (
    <SelectPrimitive.Root {...props}>
      <SelectPrimitive.Trigger
        className={cn(
          'flex h-9 items-center justify-between gap-2 rounded-lg border border-border bg-surface-raised px-3 text-sm text-text-secondary',
          'transition-all duration-200 ease-out hover:border-border-strong hover:text-text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25',
          'disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-text-muted',
          className
        )}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon>
          <ChevronDown size={14} className="text-text-muted" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="z-50 min-w-[8rem] overflow-hidden rounded-xl border border-border-strong glass-card bg-surface-raised shadow-card animate-in fade-in-0 zoom-in-95"
          position="popper"
          sideOffset={4}
        >
          <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export function SelectItem({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex cursor-pointer items-center gap-2 rounded-lg py-2 pl-8 pr-3 text-sm text-text-secondary outline-none',
        'hover:bg-surface-hover hover:text-text-primary focus:bg-surface-hover focus:text-text-primary',
        'data-[state=checked]:text-text-primary',
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemIndicator className="absolute left-2">
        <Check size={13} className="text-accent" />
      </SelectPrimitive.ItemIndicator>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}
