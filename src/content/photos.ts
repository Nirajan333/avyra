import type { ArtKind, PhotoSlot, Tone } from '@/types'

/**
 * ALL PHOTOS ARE CONTROLLED FROM THIS ONE FILE AND ONE FOLDER.
 *
 * To use a photo: save it in src/assets/photos/ with the slot name as the file name, for
 * example `hero.jpg`, `skincare.webp` or `work-barrier-season.png`. It shows up straight away.
 * To change it later: replace the file, keeping the name. No code changes needed.
 *
 * A slot with no photo shows an abstract placeholder, so the site always looks finished.
 *
 * `alt` is what screen readers say. Update it when you change a photo.
 * `shape` is the ideal crop, `search` is a good phrase to look for on a free photo site.
 */
interface PhotoSlotInfo {
  alt: string
  shape: string
  search: string
  placeholder: { art: ArtKind; tone: Tone }
}

export const photoSlots: Record<PhotoSlot, PhotoSlotInfo> = {
  hero: {
    alt: 'Soft, natural light on a calm beauty scene',
    shape: 'Portrait, 4:5',
    search: 'minimal beauty soft light',
    placeholder: { art: 'arch', tone: 'plum' },
  },
  about: {
    alt: 'A relaxed morning routine in soft light',
    shape: 'Portrait, 4:5',
    search: 'morning routine bathroom light',
    placeholder: { art: 'stack', tone: 'plum' },
  },
  skincare: {
    alt: 'Skincare',
    shape: 'Portrait, 4:5',
    search: 'skincare glow',
    placeholder: { art: 'orb', tone: 'blush' },
  },
  makeup: {
    alt: 'Makeup',
    shape: 'Portrait, 4:5',
    search: 'makeup soft colour',
    placeholder: { art: 'petal', tone: 'plum' },
  },
  'on-the-go': {
    alt: 'Beauty on the go',
    shape: 'Portrait, 4:5',
    search: 'makeup brushes travel',
    placeholder: { art: 'halo', tone: 'ink' },
  },
  'hair-and-appearance': {
    alt: 'Hair and appearance',
    shape: 'Portrait, 4:5',
    search: 'smooth shiny hair',
    placeholder: { art: 'wave', tone: 'deep' },
  },
  'work-good-light-anywhere': {
    alt: 'Getting ready in natural window light',
    shape: 'Landscape, 16:10',
    search: 'getting ready window light',
    placeholder: { art: 'halo', tone: 'ink' },
  },
  'work-barrier-season': {
    alt: 'Soft winter skincare mood',
    shape: 'Landscape, 16:10',
    search: 'winter skincare cozy',
    placeholder: { art: 'orb', tone: 'blush' },
  },
  'work-backstage-edit': {
    alt: 'Backstage at a fashion show',
    shape: 'Landscape, 16:10',
    search: 'backstage makeup',
    placeholder: { art: 'petal', tone: 'plum' },
  },
}

/**
 * Optional: use a photo hosted somewhere else by pasting its full URL here. It takes priority
 * over a file in src/assets/photos. Example: hero: 'https://example.com/hero.jpg'
 */
const hostedPhotos: Partial<Record<PhotoSlot, string>> = {}

// Every image in src/assets/photos, keyed by file name without the extension.
const files = import.meta.glob<string>('/src/assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const filesByName = new Map<string, string>(
  Object.entries(files).map(([path, url]) => [
    (path.split('/').pop() ?? path).replace(/\.[^.]+$/, ''),
    url,
  ]),
)

/** The photo for a slot, or undefined when none has been added yet. */
export function getPhotoUrl(slot: PhotoSlot): string | undefined {
  return hostedPhotos[slot] ?? filesByName.get(slot)
}
