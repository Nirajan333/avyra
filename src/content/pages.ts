import type { CallToAction } from '@/types'

/** Copy for the smaller pages. Home and About have their own files. */

export const collectionsPage = {
  seo: {
    title: 'Collections',
    description: 'Skincare, makeup, on-the-go tools and hair and appearance from Avyra Beauty.',
  },
  title: 'Collections',
  description: 'Four collections built around the way you really get ready.',
  otherTitle: 'More collections',
}

export const workPage = {
  seo: {
    title: 'Work',
    description: 'Campaigns, launches and collaborations from Avyra Beauty, told start to finish.',
  },
  title: 'Work',
  description: 'Campaigns, launches and collaborations, told start to finish.',
  conceptTitle: 'Concept',
  processTitle: 'Process',
  scopeTitle: 'What we made',
  moreTitle: 'More work',
}

export const contactPage = {
  seo: {
    title: 'Contact',
    description: 'Find Avyra Beauty on social media.',
  },
  title: 'Contact',
  description: 'Find Avyra on social. Pick a platform and say hello.',
  opensInNewTab: 'Opens in a new tab',
  empty: {
    title: 'No social links yet.',
    description:
      'Add your profile URLs to the VITE_SOCIAL_ variables in the .env file and they will appear here.',
  },
}

export const notFound = {
  seo: {
    title: 'Page not found',
    description: 'This page could not be found.',
  },
  title: 'That page is not in the bag.',
  description: 'Check the address, or head back to something we know is there.',
  primary: { label: 'Back to home', to: '/' } satisfies CallToAction,
  secondary: { label: 'Browse collections', to: '/collections' } satisfies CallToAction,
}

export const emptyEntity = {
  title: 'We could not find that.',
  description: 'The link may be out of date. Here are some places to start instead.',
}

/** Closing banner shown at the bottom of the main pages. */
export const sharedCta = {
  title: 'Come say hello.',
  description: 'Find Avyra on social and send us a message on whichever platform you like.',
  action: { label: 'Contact', to: '/contact' } satisfies CallToAction,
}
