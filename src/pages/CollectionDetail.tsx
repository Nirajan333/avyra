import { Link, useParams } from 'react-router-dom'
import { CTABanner } from '@/components/features/CTABanner'
import { PageHero } from '@/components/features/PageHero'
import { Photo } from '@/components/features/Photo'
import { Seo } from '@/components/layout/Seo'
import { FadeIn } from '@/components/motion/FadeIn'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { collections, getCollection } from '@/content/collections'
import { collectionsPage, emptyEntity, sharedCta } from '@/content/pages'
import NotFound from '@/pages/NotFound'

export default function CollectionDetail() {
  const { slug = '' } = useParams()
  const collection = getCollection(slug)

  if (!collection) return <NotFound {...emptyEntity} />

  const others = collections.filter((item) => item.slug !== collection.slug)

  return (
    <>
      <Seo title={collection.name} description={collection.blurb} />
      <PageHero title={collection.name} description={collection.blurb} />

      <Container>
        <Photo slot={collection.photo} priority className="aspect-[4/3] rounded-5xl md:aspect-[16/9]" />
      </Container>

      <Section spacing="tight">
        <FadeIn className="grid gap-6 md:grid-cols-2 md:gap-12">
          {collection.intro.map((paragraph) => (
            <p key={paragraph} className="max-w-prose text-lg text-taupe">
              {paragraph}
            </p>
          ))}
        </FadeIn>
      </Section>

      <Section spacing="tight" aria-labelledby="other-heading">
        <SectionHeading id="other-heading" title={collectionsPage.otherTitle} />
        <ul className="mt-8 flex flex-wrap gap-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/collections/${item.slug}`}
                className="inline-block rounded-full border border-ink/25 px-6 py-3 text-lg transition-colors hover:bg-ink hover:text-paper"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABanner
        title={sharedCta.title}
        description={sharedCta.description}
        action={sharedCta.action}
      />
    </>
  )
}
