import type { Collection } from '@/types'

/** Collections describe categories only. No product names, no product claims. */
export const collections: Collection[] = [
  {
    slug: 'skincare',
    name: 'Skincare',
    blurb: 'Calm, comfortable skin that holds up all day.',
    intro: [
      'Skincare for people with places to be. Simple routines, soft textures and a focus on keeping skin comfortable from morning to night.',
      'This collection is about the feeling of skin that has been looked after: calm, balanced and easy to wear makeup over.',
    ],
    photo: 'skincare',
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    blurb: 'Colour that moves with you and forgives a quick hand.',
    intro: [
      'Makeup for faces that get done in motion. Soft finishes, wearable colour and an easy, blended look.',
      'This collection is about confidence without effort: a few quick moments that make you feel like yourself.',
    ],
    photo: 'makeup',
  },
  {
    slug: 'on-the-go',
    name: 'On-the-go tools',
    blurb: 'Light, brushes and kits sized for a coat pocket.',
    intro: [
      'The part of getting ready nobody photographs: the light you do it in and the tools you do it with.',
      'This collection is about beauty that travels: small, light and easy to reach for wherever you happen to be.',
    ],
    photo: 'on-the-go',
  },
  {
    slug: 'hair-and-appearance',
    name: 'Hair & appearance',
    blurb: 'Smooth, shiny and held in place all day.',
    intro: [
      'The finishing touches. Hair that behaves, a polished look and the small details that make the difference between ready and nearly ready.',
      'This collection is about ease: getting out the door feeling put together.',
    ],
    photo: 'hair-and-appearance',
  },
]

export const getCollection = (slug: string): Collection | undefined =>
  collections.find((collection) => collection.slug === slug)
