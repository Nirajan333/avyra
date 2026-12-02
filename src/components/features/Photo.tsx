import { ArtTile } from '@/components/features/ArtTile'
import { getPhotoUrl, photoSlots } from '@/content/photos'
import type { PhotoSlot } from '@/types'
import { cn } from '@/utils/cn'

interface PhotoProps {
  slot: PhotoSlot
  /** Size, shape and corners of the frame, for example "aspect-[4/5] rounded-3xl". */
  className?: string
  /** Load immediately. Use for the first image on a page only. */
  priority?: boolean
  /** Slowly zoom on hover. The parent needs the `group` class. */
  zoom?: boolean
}

/**
 * The one component every photo goes through. Shows the file for the slot (see
 * src/content/photos.ts) and falls back to an abstract placeholder if there isn't one.
 */
export function Photo({ slot, className, priority = false, zoom = false }: PhotoProps) {
  const info = photoSlots[slot]
  const url = getPhotoUrl(slot)
  const zoomStyles = zoom
    ? 'transition-transform duration-700 ease-out-expo group-hover:scale-105 group-focus-visible:scale-105'
    : ''

  if (!url) {
    return (
      <ArtTile
        art={info.placeholder.art}
        tone={info.placeholder.tone}
        className={className}
        artClassName={zoomStyles}
      />
    )
  }

  return (
    <div className={cn('relative overflow-hidden bg-blush', className)}>
      <img
        src={url}
        alt={info.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn('absolute inset-0 size-full object-cover', zoomStyles)}
      />
    </div>
  )
}
