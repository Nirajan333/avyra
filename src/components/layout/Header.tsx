import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Wordmark } from '@/components/layout/Wordmark'
import { Button } from '@/components/ui/Button'
import { headerCta, mainNav } from '@/content/nav'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { getLenis } from '@/lib/lenis'
import { cn } from '@/utils/cn'

/** Sticky glass header: hides while scrolling down, returns on scroll up. */
export function Header() {
  const { scrollY } = useScroll()
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  // Remember which route the menu was opened on: navigating elsewhere closes it.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null)
  const menuOpen = openOnPath === pathname
  const setMenuOpen = (open: boolean) => setOpenOnPath(open ? pathname : null)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > 160)
  })

  // Freeze the page behind the open menu, and close it on Escape.
  useEffect(() => {
    if (!menuOpen) return
    getLenis()?.stop()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenOnPath(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      getLenis()?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const linkStyles = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-100',
      isActive ? 'after:scale-x-100' : 'after:scale-x-0',
    )

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? '-110%' : '0%' }}
        transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
      >
        <div className="mx-auto flex max-w-page items-center justify-between rounded-full border border-ink/10 bg-paper/70 py-2.5 pl-6 pr-2.5 shadow-soft backdrop-blur-xl">
          <Wordmark />

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {mainNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkStyles}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button to={headerCta.to} size="sm" className="hidden md:inline-flex">
              {headerCta.label}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full bg-ink text-paper md:hidden"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="size-4">
                <path
                  d={menuOpen ? 'M4 4l12 12M16 4L4 16' : 'M3 6h14M3 14h14'}
                  stroke="currentColor"
                  strokeWidth="1.75"
                  fill="none"
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reducedMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={reducedMotion ? undefined : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-plum px-6 pb-10 pt-28 text-on-plum md:hidden"
          >
            <nav aria-label="Menu">
              <ul className="space-y-2">
                {[{ label: 'Home', to: '/' }, ...mainNav].map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} end className="block py-1 font-display text-display-md">
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <Button
              to={headerCta.to}
              size="lg"
              className="bg-paper text-ink hover:bg-ink hover:text-paper"
            >
              {headerCta.label}
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
