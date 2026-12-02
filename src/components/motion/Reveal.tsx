import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Direction = 'up' | 'left'

const hidden: Record<Direction, string> = {
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
}

interface RevealProps {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
}

/** Wipes content into view with a clip-path as it scrolls on screen. Good for imagery. */
export function Reveal({ children, direction = 'up', delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ clipPath: hidden[direction] }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  )
}
