import { env } from '@/config/env'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Loads Google Analytics when VITE_GA_ID is set. Does nothing otherwise. */
export function initAnalytics(): void {
  if (!env.GA_ID || window.gtag) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(env.GA_ID)}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', env.GA_ID, { send_page_view: false })
}

export function trackPageView(path: string): void {
  window.gtag?.('event', 'page_view', { page_path: path })
}
