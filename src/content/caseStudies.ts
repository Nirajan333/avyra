import type { CaseStudy } from '@/types'

/**
 * Placeholder projects, written without naming any product. Replace the stories,
 * deliverables and years with your real work.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'good-light-anywhere',
    title: 'Good light, anywhere',
    summary: 'A campaign about getting ready on the move, in the light you actually have.',
    year: '2026',
    role: 'Campaign',
    photo: 'work-good-light-anywhere',
    concept: [
      'Most people get ready in the worst light of the day: a lift, a car, a train window. The campaign asked one question. What if good light came with you?',
      'We filmed real morning routines in places nobody photographs, and let each of them turn into a small studio.',
    ],
    process: [
      {
        title: 'Listen',
        text: 'Two weeks riding commutes, noting where and how people really get ready.',
      },
      {
        title: 'Shape the story',
        text: 'Those observations became a simple idea: beauty that travels with you.',
      },
      {
        title: 'Shoot',
        text: 'Eight everyday locations and one rule: no studio lighting.',
      },
      {
        title: 'Launch',
        text: 'A short film, a lookbook and a run of social content released together.',
      },
    ],
    deliverables: ['Campaign film', 'Lookbook', 'Social content', 'Creator seeding'],
  },
  {
    slug: 'barrier-season',
    title: 'Barrier Season',
    summary: 'A winter skincare story built on one idea: comfort first.',
    year: '2026',
    role: 'Seasonal campaign',
    photo: 'work-barrier-season',
    concept: [
      'The first cold week is when skin complains loudest. Barrier Season is a quiet story about getting through it without anything harsh.',
      'The visual language is soft: gentle light, close crops and textures you can almost feel.',
    ],
    process: [
      {
        title: 'Research',
        text: 'Forty conversations about what skin does the week the heating comes on.',
      },
      {
        title: 'Routine',
        text: 'A simple three-step story with nothing to decode.',
      },
      {
        title: 'Story',
        text: 'Five short films, one for each thing skin complains about.',
      },
    ],
    deliverables: ['Short film series', 'Editorial stills', 'Social content'],
  },
  {
    slug: 'backstage-edit',
    title: 'The Backstage Edit',
    summary: 'Working with makeup artists to design beauty tools that survive a fashion week.',
    year: '2025',
    role: 'Collaboration',
    photo: 'work-backstage-edit',
    concept: [
      'Backstage kits are built for speed and abuse. We asked six working artists what they would change about the tools they carry every day.',
      'Their answers shaped a range that is smaller, washable and quick to find in the dark.',
    ],
    process: [
      {
        title: 'Interview',
        text: 'Six artists, six kit tours and a long list of things that always go missing.',
      },
      {
        title: 'Test',
        text: 'Early versions went through a season of shows and came back with notes.',
      },
      {
        title: 'Refine',
        text: 'Everything got smaller, easier to clean and simpler to pack.',
      },
      {
        title: 'Release',
        text: 'Each artist told their own story in a short interview.',
      },
    ],
    deliverables: ['Artist interviews', 'Behind-the-scenes film', 'Editorial features'],
  },
]

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.slug === slug)
