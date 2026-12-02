import { Link } from 'react-router-dom'
import { Photo } from '@/components/features/Photo'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import { collections } from '@/content/collections'
import { cn } from '@/utils/cn'

interface CollectionGridProps {
  /** 4: one row of four on desktop. 2: larger tiles, two per row. */
  columns?: 2 | 4
  className?: string
}

/** The four collections as photo tiles with the name underneath. Used on Home and Collections. */
export function CollectionGrid({ columns = 4, className }: CollectionGridProps) {
  return (
    <StaggerGroup
      className={cn(
        'grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2',
        columns === 4 && 'lg:grid-cols-4',
        className,
      )}
    >
      {collections.map((collection) => (
        <StaggerItem key={collection.slug}>
          <Link to={`/collections/${collection.slug}`} className="group block">
            <Photo slot={collection.photo} zoom className="aspect-[4/5] rounded-3xl" />
            <h3 className="mt-4 font-display text-display-sm">{collection.name}</h3>
            <p className="mt-1 max-w-xs text-taupe">{collection.blurb}</p>
          </Link>
        </StaggerItem>
      ))}
    </StaggerGroup>
  )
}
