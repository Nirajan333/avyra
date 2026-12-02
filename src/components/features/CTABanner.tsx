import { Button } from '@/components/ui/Button'
import type { CallToAction } from '@/types'

interface CTABannerProps {
  title: string
  description: string
  action: CallToAction
}

/** Full-width closing call to action. One per page. */
export function CTABanner({ title, description, action }: CTABannerProps) {
  return (
    <section className="px-5 pb-5 md:px-10 md:pb-10">
      <div className="mx-auto max-w-page rounded-5xl bg-plum px-8 py-16 text-on-plum md:px-16 md:py-28">
        <h2 className="max-w-4xl font-display text-display-lg">{title}</h2>
        <p className="mt-6 max-w-xl text-lg opacity-85">{description}</p>
        <div className="mt-10">
          <Button
            to={action.to}
            size="lg"
            className="bg-paper text-ink hover:bg-ink hover:text-paper"
          >
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
