export type CollectionSlug = 'skincare' | 'makeup' | 'on-the-go' | 'hair-and-appearance'

/**
 * Every place the site shows a photo. The name is also the file name: put `hero.jpg` in
 * src/assets/photos and it appears. See src/content/photos.ts.
 */
export type PhotoSlot =
  | 'hero'
  | 'about'
  | 'skincare'
  | 'makeup'
  | 'on-the-go'
  | 'hair-and-appearance'
  | 'work-good-light-anywhere'
  | 'work-barrier-season'
  | 'work-backstage-edit'

/** Abstract shape shown in a slot until a photo is added. */
export type ArtKind = 'arch' | 'orb' | 'pill' | 'petal' | 'ripple' | 'stack' | 'halo' | 'wave'

/** Background and shape colour pairing for the placeholder. Defined in ArtTile. */
export type Tone = 'blush' | 'deep' | 'plum' | 'ink'

export interface NavItem {
  label: string
  to: string
}

export interface NavGroup {
  title: string
  items: NavItem[]
}

export interface Collection {
  slug: CollectionSlug
  name: string
  blurb: string
  intro: string[]
  photo: PhotoSlot
}

export interface CaseStudyStep {
  title: string
  text: string
}

export interface CaseStudy {
  slug: string
  title: string
  summary: string
  year: string
  role: string
  photo: PhotoSlot
  concept: string[]
  process: CaseStudyStep[]
  /** What was made for the project, for example "Campaign film". */
  deliverables: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ValueItem {
  title: string
  text: string
}

export interface TimelineStep {
  title: string
  text: string
}

export interface CallToAction {
  label: string
  to: string
}
