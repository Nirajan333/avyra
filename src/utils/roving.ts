/**
 * Maps an arrow/Home/End key to the index that should receive focus, or null when the
 * key is not a navigation key. Shared by Tabs and ChoiceChips.
 */
export function nextIndex(
  key: string,
  current: number,
  length: number,
  { vertical = false }: { vertical?: boolean } = {},
): number | null {
  const forward = key === 'ArrowRight' || (vertical && key === 'ArrowDown')
  const backward = key === 'ArrowLeft' || (vertical && key === 'ArrowUp')

  if (forward) return (current + 1) % length
  if (backward) return (current - 1 + length) % length
  if (key === 'Home') return 0
  if (key === 'End') return length - 1
  return null
}
