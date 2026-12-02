import { useRef, type ReactNode } from 'react'
import { motion, useTransform } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useScrollProgress } from '@/hooks/useScrollProgress'

interface ParallaxProps {
  children: ReactNode
  /** Travel as a fraction of 100px each way. Negative values move against the scroll. */
  speed?: number
  className?: string
}

/** Shifts its content vertically at a different rate to the page scroll. */
export function Parallax({ children, speed = 0.4, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const progress = useScrollProgress(ref, ['start end', 'end start'])
  const y = useTransform(progress, [0, 1], [speed * -100, speed * 100])

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reducedMotion ? 0 : y }}>{children}</motion.div>
    </div>
  )
}
