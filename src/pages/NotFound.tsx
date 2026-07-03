import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-mono-tabular text-6xl font-semibold text-accent/40">404</p>
      <h1 className="mt-4 font-display text-xl font-semibold text-text-primary">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-text-muted">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className={cn(buttonVariants(), 'mt-6 gap-2')}
      >
        <Compass size={16} aria-hidden />
        Back to dashboard
      </Link>
    </div>
  )
}
