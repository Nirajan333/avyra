import type { FaqItem } from '@/types'

/** Question and answer list built on native <details>, so it works without JavaScript. */
export function Accordion({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-ink/20 border-y border-ink/20">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden className="relative size-4 shrink-0">
              <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="mt-3 max-w-prose text-taupe">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
