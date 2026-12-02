import type { NavGroup, NavItem } from '@/types'

export const mainNav: NavItem[] = [
  { label: 'Collections', to: '/collections' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
]

export const headerCta: NavItem = { label: 'Contact', to: '/contact' }

export const footerNav: NavGroup[] = [
  {
    title: 'Collections',
    items: [
      { label: 'Skincare', to: '/collections/skincare' },
      { label: 'Makeup', to: '/collections/makeup' },
      { label: 'On-the-go tools', to: '/collections/on-the-go' },
      { label: 'Hair & appearance', to: '/collections/hair-and-appearance' },
    ],
  },
  {
    title: 'Studio',
    items: [
      { label: 'Work', to: '/work' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export const footerContent = {
  socialsTitle: 'Find us online',
  legal: 'All rights reserved.',
  note: 'Artwork is a placeholder for photography.',
}
