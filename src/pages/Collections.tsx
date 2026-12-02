import { CollectionGrid } from '@/components/features/CollectionGrid'
import { CTABanner } from '@/components/features/CTABanner'
import { PageHero } from '@/components/features/PageHero'
import { Seo } from '@/components/layout/Seo'
import { Section } from '@/components/ui/Section'
import { collectionsPage, sharedCta } from '@/content/pages'

export default function Collections() {
  return (
    <>
      <Seo title={collectionsPage.seo.title} description={collectionsPage.seo.description} />
      <PageHero title={collectionsPage.title} description={collectionsPage.description} />
      <Section spacing="tight">
        <CollectionGrid columns={2} />
      </Section>
      <CTABanner
        title={sharedCta.title}
        description={sharedCta.description}
        action={sharedCta.action}
      />
    </>
  )
}
