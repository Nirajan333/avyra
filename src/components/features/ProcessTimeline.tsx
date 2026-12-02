import type { TimelineStep } from '@/types'

/** Numbered vertical timeline. Numbers are used because the steps happen in order. */
export function ProcessTimeline({ steps }: { steps: readonly TimelineStep[] }) {
  return (
    <ol className="relative space-y-10 border-l border-ink/25 pl-8 md:pl-12">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span
            aria-hidden
            className="absolute -left-[3.15rem] top-0.5 grid size-9 place-items-center rounded-full border border-ink/25 bg-paper text-sm md:-left-[4.15rem]"
          >
            {index + 1}
          </span>
          <h3 className="font-display text-display-sm">{step.title}</h3>
          <p className="mt-2 max-w-prose text-taupe">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}
