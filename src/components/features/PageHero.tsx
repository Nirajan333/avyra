import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { TextReveal } from '@/components/motion/TextReveal'

interface PageHeroProps {
  title: string
  description?: ReactNode
  children?: ReactNode
}

/** Title block at the top of every inner page. */
export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <header className="pb-12 pt-40 md:pb-20 md:pt-52">
      <Container>
        <TextReveal as="h1" text={title} immediate className="font-display text-display-xl" />
        {description ? <p className="mt-8 max-w-xl text-xl text-taupe">{description}</p> : null}
        {children}
      </Container>
    </header>
  )
}
