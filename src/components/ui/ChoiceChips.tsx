import { useRef, type KeyboardEvent } from 'react'
import { cn } from '@/utils/cn'
import { nextIndex } from '@/utils/roving'

interface ChoiceChipsProps<T extends string> {
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** A single-choice filter shown as pills. Behaves as a radio group, arrow keys included. */
export function ChoiceChips<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: ChoiceChipsProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = nextIndex(event.key, index, options.length, { vertical: true })
    if (next === null) return

    event.preventDefault()
    const option = options[next]
    if (option === undefined) return
    onChange(option)
    refs.current[next]?.focus()
  }

  return (
    <div role="radiogroup" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((option, index) => {
        const selected = option === value
        return (
          <button
            key={option}
            ref={(element) => {
              refs.current[index] = element
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              'rounded-full border px-5 py-2 text-base transition-colors duration-300',
              selected
                ? 'border-ink bg-ink text-paper'
                : 'border-ink/25 text-ink hover:border-ink',
            )}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
