/**
 * Turns a profile URL into a readable handle.
 * https://instagram.com/avyra -> @avyra, https://tiktok.com/@avyra -> @avyra,
 * https://instagram.com -> instagram.com
 */
export function handleFromUrl(url: string): string {
  try {
    const { hostname, pathname } = new URL(url)
    const last = pathname.split('/').filter(Boolean).pop()
    return last ? `@${last.replace(/^@/, '')}` : hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
