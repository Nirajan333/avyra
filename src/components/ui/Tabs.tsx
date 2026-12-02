import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { nextIndex } from '@/utils/roving'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  items: readonly TabItem[]
  label: string
  defaultId?: string
}

/** Accessible tabs: arrow keys, Home and End move between tabs. */
export function Tabs({ items, label, defaultId }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultId ?? items[0]?.id)
  const baseId = useId()
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = nextIndex(event.key, index, items.length)
    if (next === null) return

    event.preventDefault()
    const target = items[next]
    if (!target) return
    setActiveId(target.id)
    tabRefs.current[target.id]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-7 border-b border-ink/20">
        {items.map((item, index) => {
          const selected = item.id === activeId
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[item.id] = element
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                '-mb-px border-b-2 py-3 text-base transition-colors',
                selected
                  ? 'border-plum text-ink'
                  : 'border-transparent text-taupe hover:text-ink',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== activeId}
          tabIndex={0}
          className="pt-6"
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
