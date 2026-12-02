import { useParams } from 'react-router-dom'
import { CaseStudySection } from '@/components/features/CaseStudySection'
import { CTABanner } from '@/components/features/CTABanner'
import { PageHero } from '@/components/features/PageHero'
import { Photo } from '@/components/features/Photo'
import { ProjectCard } from '@/components/features/ProjectCard'
import { Seo } from '@/components/layout/Seo'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { caseStudies, getCaseStudy } from '@/content/caseStudies'
import { emptyEntity, sharedCta, workPage } from '@/content/pages'
import NotFound from '@/pages/NotFound'

export default function CaseStudyDetail() {
  const { slug = '' } = useParams()
  const study = getCaseStudy(slug)

  if (!study) return <NotFound {...emptyEntity} />

  const next = caseStudies.find((item) => item.slug !== study.slug)

  return (
    <>
      <Seo title={study.title} description={study.summary} />
      <PageHero title={study.title} description={`${study.year}, ${study.role}. ${study.summary}`} />

      <Container>
        <Photo slot={study.photo} priority className="aspect-[4/3] rounded-5xl md:aspect-[16/10]" />

        <CaseStudySection title={workPage.conceptTitle} className="mt-14 md:mt-20">
          <div className="space-y-6">
            {study.concept.map((paragraph) => (
              <p key={paragraph} className="max-w-prose text-xl">
                {paragraph}
              </p>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title={workPage.processTitle}>
          <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {study.process.map((step, index) => (
              <li key={step.title}>
                <p className="text-sm text-taupe">Step {index + 1}</p>
                <h3 className="mt-1 font-display text-display-sm">{step.title}</h3>
                <p className="mt-2 max-w-sm text-taupe">{step.text}</p>
              </li>
            ))}
          </ol>
        </CaseStudySection>

        <CaseStudySection title={workPage.scopeTitle}>
          <ul className="flex flex-wrap gap-3">
            {study.deliverables.map((item) => (
              <li key={item}>
                <Badge tone="outline" className="px-5 py-2 text-base">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        </CaseStudySection>
      </Container>

      {next ? (
        <Section spacing="default" aria-labelledby="more-work-heading">
          <SectionHeading id="more-work-heading" title={workPage.moreTitle} />
          <div className="mt-10 max-w-3xl">
            <ProjectCard study={next} />
          </div>
        </Section>
      ) : null}

      <CTABanner
        title={sharedCta.title}
        description={sharedCta.description}
        action={sharedCta.action}
      />
    </>
  )
}
