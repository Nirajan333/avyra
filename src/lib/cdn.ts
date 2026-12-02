import { env } from '@/config/env'

/** Resolves an asset path against VITE_CDN_URL, or the site root when no CDN is set. */
export function cdnUrl(path: string): string {
  const clean = path.replace(/^\//, '')
  return env.CDN_URL ? `${env.CDN_URL}/${clean}` : `/${clean}`
}
