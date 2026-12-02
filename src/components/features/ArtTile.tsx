import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { BrandArt } from '@/components/features/BrandArt'
import type { ArtKind } from '@/types'
import { cn } from '@/utils/cn'

/**
 * A tone sets the tile background, the object colour (text colour) and the highlight
 * colour (--hi) in one place. Add a tone here and it works everywhere.
 */
const tileStyles = cva('relative isolate overflow-hidden', {
  variants: {
    tone: {
      blush: 'bg-blush text-plum [--hi:rgb(var(--paper))]',
      deep: 'bg-blush-deep text-ink [--hi:rgb(var(--paper))]',
      plum: 'bg-plum text-on-plum [--hi:rgb(var(--plum))]',
      ink: 'bg-ink text-paper [--hi:rgb(var(--ink))]',
    },
  },
  defaultVariants: { tone: 'blush' },
})

interface ArtTileProps extends VariantProps<typeof tileStyles> {
  art: ArtKind
  label?: string
  className?: string
  /** Override the illustration's size or position. */
  artClassName?: string
  /** Content drawn over the art. Give it `relative` so it paints above the artwork. */
  children?: ReactNode
}

export function ArtTile({ art, tone, label, className, artClassName, children }: ArtTileProps) {
  return (
    <div className={cn(tileStyles({ tone }), className)}>
      <BrandArt
        kind={art}
        label={label}
        className={cn('absolute inset-0 m-auto h-[82%] w-auto', artClassName)}
      />
      {children}
    </div>
  )
}
