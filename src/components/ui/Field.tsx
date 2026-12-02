import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface FieldShellProps {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: ReactNode
}

/** Label, hint and error text around a form control. */
export function FieldShell({ id, label, error, hint, className, children }: FieldShellProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-plum">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-taupe">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
