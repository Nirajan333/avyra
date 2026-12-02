import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeStyles = cva('inline-flex items-center rounded-full px-3 py-1 text-sm font-medium', {
  variants: {
    tone: {
      neutral: 'bg-ink/10 text-ink',
      accent: 'bg-plum text-on-plum',
      outline: 'border border-ink/25 text-ink',
    },
  },
  defaultVariants: { tone: 'neutral' },
})

interface BadgeProps extends VariantProps<typeof badgeStyles> {
  children: ReactNode
  className?: string
}

export function Badge({ tone, className, children }: BadgeProps) {
  return <span className={cn(badgeStyles({ tone }), className)}>{children}</span>
}
