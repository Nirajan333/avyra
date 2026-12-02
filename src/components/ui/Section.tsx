import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Container } from '@/components/ui/Container'
import { cn } from '@/utils/cn'

const sectionStyles = cva('relative', {
  variants: {
    spacing: {
      none: '',
      tight: 'py-12 md:py-16',
      default: 'py-20 md:py-32',
      loose: 'py-28 md:py-44',
    },
    tone: {
      none: '',
      blush: 'bg-blush',
      ink: 'bg-ink text-paper',
      plum: 'bg-plum text-on-plum',
    },
  },
  defaultVariants: { spacing: 'default', tone: 'none' },
})

interface SectionProps extends VariantProps<typeof sectionStyles> {
  id?: string
  'aria-labelledby'?: string
  /** Wrap children in a Container. Turn off for full-bleed content. */
  contained?: boolean
  className?: string
  children: ReactNode
}

/** A page band with consistent vertical rhythm. */
export function Section({
  spacing,
  tone,
  contained = true,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section className={cn(sectionStyles({ spacing, tone }), className)} {...rest}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  )
}
