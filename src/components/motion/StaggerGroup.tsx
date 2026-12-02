import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

interface StaggerGroupProps {
  children: ReactNode
  /** Seconds between each child. */
  stagger?: number
  className?: string
}

/** Reveals its StaggerItem children one after another when scrolled into view. */
export function StaggerGroup({ children, stagger = 0.08, className }: StaggerGroupProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return <div className={className}>{children}</div>

  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  )
}
