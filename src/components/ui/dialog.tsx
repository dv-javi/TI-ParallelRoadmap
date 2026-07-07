import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export const DialogRoot = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

export function DialogOverlay({ className, ...props }: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn('fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm animate-in fade-in-0', className)}
      {...props}
    />
  )
}

export function DialogContent({
  className,
  children,
  title,
  description,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  title?: string
  description?: string
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-full max-w-xl -translate-x-1/2 -translate-y-1/2',
          'rounded-xl border border-border-strong glass-card bg-surface-raised shadow-card',
          'animate-in fade-in-0 zoom-in-95 slide-in-from-top-2',
          className
        )}
        {...props}
      >
        {(title || description) && (
          <div className="border-b border-border px-6 py-4">
            {title && (
              <DialogPrimitive.Title className="font-display text-base font-semibold text-text-primary">
                {title}
              </DialogPrimitive.Title>
            )}
            {description && (
              <DialogPrimitive.Description className="mt-0.5 text-sm text-text-muted">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
        )}
        <div className="p-6">{children}</div>
        <DialogPrimitive.Close
          className="absolute right-4 top-4 rounded-md p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary focus:outline-none"
          aria-label="Close dialog"
        >
          <X size={16} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}
