import { CTABanner } from '@/components/features/CTABanner'
import { PageHero } from '@/components/features/PageHero'
import { ProjectCard } from '@/components/features/ProjectCard'
import { Seo } from '@/components/layout/Seo'
import { FadeIn } from '@/components/motion/FadeIn'
import { Section } from '@/components/ui/Section'
import { caseStudies } from '@/content/caseStudies'
import { sharedCta, workPage } from '@/content/pages'

export default function Work() {
  return (
    <>
      <Seo title={workPage.seo.title} description={workPage.seo.description} />
      <PageHero title={workPage.title} description={workPage.description} />
      <Section spacing="tight">
        <div className="grid gap-x-5 gap-y-16 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <FadeIn key={study.slug} className={index % 2 === 1 ? 'md:mt-24' : ''}>
              <ProjectCard study={study} />
            </FadeIn>
          ))}
        </div>
      </Section>
      <CTABanner title={sharedCta.title} description={sharedCta.description} action={sharedCta.action} />
    </>
  )
}
