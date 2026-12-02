import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface FadeInProps {
  children: ReactNode
  delay?: number
  /** Distance in px the content rises while fading in. */
  y?: number
  className?: string
}

/** Fades content in once as it scrolls into view. Use sparingly. */
export function FadeIn({ children, delay = 0, y = 16, className }: FadeInProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
