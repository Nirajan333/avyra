import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTop } from '@/lib/lenis'
import { trackPageView } from '@/lib/analytics'

/** On every route change: scroll to the top and report the page view. Renders nothing. */
export function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    scrollToTop()
    trackPageView(pathname)
  }, [pathname])

  return null
}
