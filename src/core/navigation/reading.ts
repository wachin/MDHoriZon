/** How far through the document the reader is, from 0 to 1. */
export function readingProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const scrollable = scrollHeight - clientHeight

  // A document that fits on the screen has nothing to scroll; saying "100 %" would be a lie.
  if (scrollable <= 0) return 0

  return Math.min(1, Math.max(0, scrollY / scrollable))
}

export type HeadingPosition = {
  id: string
  /** Distance from the top of the document, in CSS pixels. */
  top: number
}

/**
 * The heading the reader is currently inside: the last one that has already passed the reading line.
 *
 * `positions` are in document order, which is the order the headings appear in the text. A heading
 * below the line has not been reached; one above it has. Returned as an id rather than an index so a
 * caller can compare it with what it rendered, and `undefined` before the first heading.
 */
export function activeHeading(
  positions: readonly HeadingPosition[],
  readingLine: number,
): string | undefined {
  let active: string | undefined

  for (const position of positions) {
    if (position.top <= readingLine) active = position.id
  }

  return active
}
