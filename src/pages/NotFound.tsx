import { ArtTile } from '@/components/features/ArtTile'
import { Seo } from '@/components/layout/Seo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { notFound } from '@/content/pages'

interface NotFoundProps {
  /** Override the default copy, for example when a collection or project link is out of date. */
  title?: string
  description?: string
}

export default function NotFound({ title = notFound.title, description = notFound.description }: NotFoundProps) {
  return (
    <>
      <Seo title={notFound.seo.title} description={notFound.seo.description} noindex />
      <Container className="grid min-h-[100svh] items-center gap-12 pb-16 pt-36 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-display-lg">{title}</h1>
          <p className="mt-6 max-w-md text-xl text-taupe">{description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to={notFound.primary.to} size="lg">
              {notFound.primary.label}
            </Button>
            <Button to={notFound.secondary.to} size="lg" variant="secondary">
              {notFound.secondary.label}
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ArtTile art="arch" tone="blush" className="aspect-square rounded-5xl" />
        </div>
      </Container>
    </>
  )
}
