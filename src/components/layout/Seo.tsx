import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { site } from '@/config/site'

interface SeoProps {
  title: string
  description: string
  /** Hide the page from search engines, for example the 404 page. */
  noindex?: boolean
}

/** Per-page title, description, canonical URL and Open Graph tags. */
export function Seo({ title, description, noindex = false }: SeoProps) {
  const { pathname } = useLocation()
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`
  const canonical = site.url ? `${site.url}${pathname}` : undefined

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      {noindex ? <meta name="robots" content="noindex" /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta name="twitter:card" content="summary" />
    </Helmet>
  )
}
