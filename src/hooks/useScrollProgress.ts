import type { RefObject } from 'react'
import { useScroll, type MotionValue } from 'motion/react'

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

/**
 * Scroll progress from 0 to 1 as a motion value. Without a target it tracks the page;
 * with one it tracks that element moving through the viewport (see `offset`).
 */
export function useScrollProgress(
  target?: RefObject<HTMLElement>,
  offset?: ScrollOffset,
): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target, offset })
  return scrollYProgress
}
