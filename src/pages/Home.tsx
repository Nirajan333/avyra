import { CollectionGrid } from '@/components/features/CollectionGrid'
import { CTABanner } from '@/components/features/CTABanner'
import { Photo } from '@/components/features/Photo'
import { Seo } from '@/components/layout/Seo'
import { FadeIn } from '@/components/motion/FadeIn'
import { TextReveal } from '@/components/motion/TextReveal'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextLink } from '@/components/ui/TextLink'
import { home } from '@/content/home'
import { sharedCta } from '@/content/pages'

/** Four blocks, top to bottom: hero, collections, one sentence about the brand, contact. */
export default function Home() {
  return (
    <>
      <Seo title={home.seo.title} description={home.seo.description} />

      <section className="pb-16 pt-32 md:pb-24 md:pt-40">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-display-xl">
              {home.hero.lines.map((line, index) => (
                <span key={line} className="block">
                  <TextReveal text={line} immediate delay={index * 0.12} />
                </span>
              ))}
            </h1>
            <FadeIn delay={0.6} y={12}>
              <p className="mt-8 max-w-md text-xl text-taupe">{home.hero.text}</p>
              <Button to={home.hero.action.to} size="lg" className="mt-8">
                {home.hero.action.label}
              </Button>
            </FadeIn>
          </div>
          <div className="lg:col-span-5">
            <Photo
              slot="hero"
              priority
              className="aspect-[4/3] rounded-5xl sm:aspect-[4/5] lg:aspect-[4/5]"
            />
          </div>
        </Container>
      </section>

      <Section aria-labelledby="collections-heading" spacing="tight">
        <SectionHeading id="collections-heading" title={home.collections.title} />
        <CollectionGrid className="mt-12" />
      </Section>

      <Section spacing="default">
        <FadeIn>
          <p className="max-w-4xl font-display text-display-md">{home.statement.text}</p>
          <p className="mt-8 text-lg">
            <TextLink to={home.statement.link.to}>{home.statement.link.label}</TextLink>
          </p>
        </FadeIn>
      </Section>

      <CTABanner
        title={sharedCta.title}
        description={sharedCta.description}
        action={sharedCta.action}
      />
    </>
  )
}
