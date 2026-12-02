import type { ElementType } from 'react'
import { motion, type Variants } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const word: Variants = {
  hidden: { y: '110%' },
  show: (custom: { index: number; delay: number }) => ({
    y: '0%',
    transition: { duration: 0.9, delay: custom.delay + custom.index * 0.045, ease: [0.16, 1, 0.3, 1] },
  }),
}

interface TextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  /** Play on mount instead of when scrolled into view. */
  immediate?: boolean
  delay?: number
  className?: string
}

/** Splits text into words that rise out of a mask. Screen readers get the plain text. */
export function TextReveal({
  text,
  as = 'span',
  immediate = false,
  delay = 0,
  className,
}: TextRevealProps) {
  const reducedMotion = useReducedMotion()
  const Tag: ElementType = as

  if (reducedMotion) return <Tag className={className}>{text}</Tag>

  const words = text.split(' ')

  return (
    <Tag className={className} aria-label={text}>
      {words.map((value, index) => (
        <span key={`${value}-${index}`} aria-hidden className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
          <motion.span
            className="inline-block"
            variants={word}
            custom={{ index, delay }}
            initial="hidden"
            animate={immediate ? 'show' : undefined}
            whileInView={immediate ? undefined : 'show'}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {value}
          </motion.span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
