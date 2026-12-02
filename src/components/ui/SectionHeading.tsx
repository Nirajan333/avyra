import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
  /** Optional action, such as a link, aligned to the end on wide screens. */
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  size?: 'md' | 'lg'
  id?: string
  className?: string
}

/** Heading block used at the top of every section. Left aligned. */
export function SectionHeading({
  title,
  description,
  action,
  as: Heading = 'h2',
  size = 'md',
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12',
        className,
      )}
    >
      <div className="max-w-3xl">
        <Heading
          id={id}
          className={cn('font-display', size === 'lg' ? 'text-display-lg' : 'text-display-md')}
        >
          {title}
        </Heading>
        {description ? <p className="mt-5 max-w-xl text-lg text-taupe">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
