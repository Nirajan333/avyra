import { Outlet } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { RouteEffects } from '@/components/layout/RouteEffects'
import { SmoothScroll } from '@/components/layout/SmoothScroll'

/** Shell shared by every page: header, content, footer and page-wide effects. */
export function PageLayout({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <RouteEffects />
      <div aria-hidden className="grain" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </>
  )
}
