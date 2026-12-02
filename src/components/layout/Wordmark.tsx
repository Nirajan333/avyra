import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { cn } from '@/utils/cn'

/**
 * Text logo. To use a real logo, replace the contents of this one component and it
 * updates in the header, footer and everywhere else.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name}, home`}
      className={cn('font-display text-3xl leading-none tracking-tight', className)}
    >
      Avyra
    </Link>
  )
}
