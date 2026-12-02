import type { ElementType, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

/** Page-width column with responsive side gutters. The only place the max width is set. */
export function Container({ as: Component = 'div', className, children }: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full max-w-page px-5 md:px-10', className)}>
      {children}
    </Component>
  )
}
