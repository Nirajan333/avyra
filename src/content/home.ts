import type { CallToAction } from '@/types'

/** All copy for the home page. Edit here, not in the components. */
export const home = {
  seo: {
    title: 'Beauty, wherever you are',
    description:
      'Avyra Beauty: skincare, makeup, on-the-go tools and hair and appearance, made to be carried.',
  },
  hero: {
    lines: ['Beauty,', 'wherever', 'you are.'],
    text: 'Skincare, makeup, on-the-go tools and hair care. Simple, soft and easy to carry.',
    action: { label: 'Explore collections', to: '/collections' } satisfies CallToAction,
  },
  collections: {
    title: 'Collections',
  },
  statement: {
    text: 'Avyra is built around the way people really get ready: quickly, in motion and in whatever light is available.',
    link: { label: 'Read our story', to: '/about' } satisfies CallToAction,
  },
}
