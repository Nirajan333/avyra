import { cn } from '@/utils/cn'

interface MarqueeProps {
  items: readonly string[]
  className?: string
}

/** Endless ticker. Pauses on hover and stops entirely with reduced motion. */
export function Marquee({ items, className }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-8 font-display text-display-sm md:px-12">{item}</span>
          <span aria-hidden className="size-2 rounded-full bg-plum" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={cn('group flex overflow-hidden', className)}>
      <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
