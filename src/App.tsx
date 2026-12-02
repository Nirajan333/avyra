import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { PageTransition } from '@/components/motion/PageTransition'
import { PageLayout } from '@/components/layout/PageLayout'
import { Skeleton } from '@/components/ui/Skeleton'

// Each page is its own chunk, so the first visit only downloads what it needs.
const Home = lazy(() => import('@/pages/Home'))
const Collections = lazy(() => import('@/pages/Collections'))
const CollectionDetail = lazy(() => import('@/pages/CollectionDetail'))
const Work = lazy(() => import('@/pages/Work'))
const CaseStudyDetail = lazy(() => import('@/pages/CaseStudyDetail'))
const About = lazy(() => import('@/pages/About'))
const Contact = lazy(() => import('@/pages/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageFallback() {
  return (
    <div className="mx-auto max-w-page px-5 pt-44 md:px-10" role="status" aria-label="Loading page">
      <Skeleton className="h-24 w-2/3" />
      <Skeleton className="mt-8 h-6 w-1/3" />
      <Skeleton className="mt-16 h-96 w-full rounded-4xl" />
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <PageLayout>
      <Suspense fallback={<PageFallback />}>
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:slug" element={<CollectionDetail />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/:slug" element={<CaseStudyDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </Suspense>
    </PageLayout>
  )
}
