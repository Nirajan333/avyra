import { useEffect, useId, useRef, type ReactNode } from 'react'
import { getLenis } from '@/lib/lenis'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

/**
 * Built on the native <dialog>, which gives us focus trapping, Escape to close and
 * inert page content for free. Click the backdrop or the close button to dismiss.
 */
export function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      getLenis()?.stop()
    } else if (!open && dialog.open) {
      dialog.close()
    }

    if (!open) getLenis()?.start()
    return () => getLenis()?.start()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-[90svh] w-[min(92vw,44rem)] overflow-y-auto rounded-4xl bg-paper p-0 text-ink shadow-lift backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 md:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id={titleId} className="font-display text-display-sm">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-paper"
          >
            <svg aria-hidden viewBox="0 0 20 20" className="size-4">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.75" fill="none" />
            </svg>
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  )
}
