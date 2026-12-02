import type { TimelineStep, ValueItem } from '@/types'

export const about = {
  seo: {
    title: 'About',
    description:
      'Avyra Beauty makes skincare, makeup and on-the-go tools for people who get ready on the move.',
  },
  title: 'Beauty that keeps up with you.',
  intro:
    'Avyra started with a small frustration: the best light, the right tools and a good routine are never where you are when you need them.',
  story: [
    'We design skincare, makeup and portable tools as one idea. Gentle enough to use every day, small enough to carry, simple enough to reach for without thinking.',
    'Everything we make is meant to be carried, reused and enjoyed, so getting ready feels less like a project and more like a habit.',
  ],
}

export const values: ValueItem[] = [
  {
    title: 'Clean and skin-friendly',
    text: 'Short ingredient lists, thoughtful formulas and care for every skin type.',
  },
  {
    title: 'Made for busy lives',
    text: 'Fast routines, forgiving colour and tools that work in two minutes on a train seat.',
  },
  {
    title: 'Built to be carried',
    text: 'Small, light and easy to clean, so what you use every day is what you actually have with you.',
  },
]

export const timelineTitle = 'How we work'

export const timeline: TimelineStep[] = [
  {
    title: 'Listen',
    text: 'We start by watching how people really get ready, in kitchens, lifts and cars.',
  },
  {
    title: 'Prototype',
    text: 'Early versions are rough, and they go into bags and coat pockets as soon as possible.',
  },
  {
    title: 'Test on real routines',
    text: 'Testers live with each idea for weeks and tell us what to change.',
  },
  {
    title: 'Refine',
    text: 'We simplify, shrink and fix whatever annoyed people.',
  },
  {
    title: 'Share',
    text: 'An idea goes out only when we would happily carry it ourselves.',
  },
]
