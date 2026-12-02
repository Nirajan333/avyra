import { createContext } from 'react'

export type ToastTone = 'success' | 'error'

export interface ToastInput {
  title: string
  description?: string
  tone?: ToastTone
}

export interface ToastContextValue {
  toast: (input: ToastInput) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
