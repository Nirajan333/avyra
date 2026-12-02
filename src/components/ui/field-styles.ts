/** Shared look for Input, Textarea and Select. */
export const fieldStyles =
  'w-full rounded-2xl border border-ink/25 bg-paper px-4 py-3 text-base text-ink placeholder:text-taupe/70 transition-colors hover:border-ink/50 aria-[invalid=true]:border-plum aria-[invalid=true]:bg-plum/5'

/** aria-describedby value that points at whichever message is showing. */
export function describedBy(id: string, error?: string, hint?: string): string | undefined {
  if (error) return `${id}-error`
  if (hint) return `${id}-hint`
  return undefined
}
