import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface CaseStudySectionProps {
  title: string
  children: ReactNode
  className?: string
}

/** Two-column block for a case study: sticky title on the left, content on the right. */
export function CaseStudySection({ title, children, className }: CaseStudySectionProps) {
  return (
    <section
      className={cn(
        'grid gap-8 border-t border-ink/20 py-14 md:grid-cols-12 md:gap-12 md:py-20',
        className,
      )}
    >
      <h2 className="font-display text-display-sm md:sticky md:top-28 md:col-span-4 md:self-start">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  )
}
