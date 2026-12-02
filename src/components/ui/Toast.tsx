import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ToastContext, type ToastInput } from '@/lib/toast-context'
import { cn } from '@/utils/cn'

interface ToastItem extends ToastInput {
  id: number
}

const DISMISS_AFTER_MS = 6000

/** Provides useToast() and renders the notification stack. Mount once near the root. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const nextId = useRef(0)
  const reducedMotion = useReducedMotion()

  const dismiss = useCallback((id: number) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback(
    (input: ToastInput) => {
      const id = nextId.current++
      setItems((current) => [...current, { ...input, id }])
      window.setTimeout(() => dismiss(id), DISMISS_AFTER_MS)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col items-center gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end"
      >
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'pointer-events-auto flex w-full max-w-sm items-start gap-4 rounded-3xl px-5 py-4 shadow-lift',
                item.tone === 'error' ? 'bg-plum text-on-plum' : 'bg-ink text-paper',
              )}
            >
              <div className="flex-1">
                <p className="font-medium">{item.title}</p>
                {item.description ? <p className="mt-1 text-sm opacity-80">{item.description}</p> : null}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="-mr-1 grid size-7 shrink-0 place-items-center rounded-full opacity-70 transition-opacity hover:opacity-100"
              >
                <svg aria-hidden viewBox="0 0 20 20" className="size-3.5">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
