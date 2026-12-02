import { useMediaQuery } from '@/hooks/useMediaQuery'

/** True when the visitor asks the OS to minimise motion. Every animation checks this. */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
