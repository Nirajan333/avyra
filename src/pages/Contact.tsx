import { PageHero } from '@/components/features/PageHero'
import { SocialLinks } from '@/components/features/SocialLinks'
import { Seo } from '@/components/layout/Seo'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { site } from '@/config/site'
import { contactPage } from '@/content/pages'

export default function Contact() {
  return (
    <>
      <Seo title={contactPage.seo.title} description={contactPage.seo.description} />
      <PageHero title={contactPage.title} description={contactPage.description} />

      <Section spacing="tight" className="min-h-[40vh]">
        {site.socials.length > 0 ? (
          <SocialLinks opensInNewTab={contactPage.opensInNewTab} />
        ) : (
          <div className="max-w-xl">
            <h2 className="font-display text-display-sm">{contactPage.empty.title}</h2>
            <p className="mt-3 text-lg text-taupe">{contactPage.empty.description}</p>
            <Button to="/" variant="secondary" className="mt-8">
              Back to home
            </Button>
          </div>
        )}
      </Section>
    </>
  )
}
