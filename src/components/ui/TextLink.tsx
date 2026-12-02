import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

const styles =
  'relative inline-block after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-100 focus-visible:after:scale-x-100'

interface TextLinkProps {
  children: ReactNode
  /** Internal route. */
  to?: string
  /** External URL. Opens in a new tab. */
  href?: string
  /** Keep the underline visible, for the current page in a nav. */
  underlined?: boolean
  className?: string
}

/** Inline link with an underline that draws in on hover. */
export function TextLink({ children, to, href, underlined = false, className }: TextLinkProps) {
  const classes = cn(styles, underlined ? 'after:scale-x-100' : 'after:scale-x-0', className)

  if (to !== undefined) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  const external = href?.startsWith('http')
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
