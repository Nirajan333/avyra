import { CTABanner } from '@/components/features/CTABanner'
import { PageHero } from '@/components/features/PageHero'
import { Photo } from '@/components/features/Photo'
import { ProcessTimeline } from '@/components/features/ProcessTimeline'
import { Seo } from '@/components/layout/Seo'
import { FadeIn } from '@/components/motion/FadeIn'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { about, timeline, timelineTitle, values } from '@/content/about'
import { sharedCta } from '@/content/pages'

export default function About() {
  return (
    <>
      <Seo title={about.seo.title} description={about.seo.description} />
      <PageHero title={about.title} description={about.intro} />

      <Section spacing="tight">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <FadeIn className="space-y-6 lg:col-span-6">
            {about.story.map((paragraph) => (
              <p key={paragraph} className="max-w-prose text-xl">
                {paragraph}
              </p>
            ))}
          </FadeIn>
          <div className="lg:col-span-5 lg:col-start-8">
            <Photo slot="about" className="aspect-[4/5] rounded-5xl" />
          </div>
        </div>
      </Section>

      <Section tone="blush" aria-labelledby="values-heading">
        <h2 id="values-heading" className="sr-only">
          Values
        </h2>
        <StaggerGroup className="grid gap-10 md:grid-cols-3 md:gap-8">
          {values.map((value) => (
            <StaggerItem key={value.title}>
              <h3 className="font-display text-display-sm">{value.title}</h3>
              <p className="mt-3 max-w-xs text-lg text-taupe">{value.text}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section aria-labelledby="timeline-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="timeline-heading" title={timelineTitle} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ProcessTimeline steps={timeline} />
          </div>
        </div>
      </Section>

      <CTABanner title={sharedCta.title} description={sharedCta.description} action={sharedCta.action} />
    </>
  )
}
