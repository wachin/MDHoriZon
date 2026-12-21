import { useEffect, useState } from 'react'
import type { ArticleHeading } from '../core/navigation/headings'
import { activeHeading } from '../core/navigation/reading'
import type { HeadingPosition } from '../core/navigation/reading'

/**
 * The heading the reader is currently inside, tracked from scroll position.
 *
 * A scroll listener rather than `IntersectionObserver`, on purpose: every Chromium WebView has it,
 * including the older engines this project has to run in, and a page has a few dozen headings at
 * most. One `getBoundingClientRect` pass per animation frame, coalesced, is cheap enough that the
 * extra compatibility is free.
 *
 * The "reading line" is a quarter of the way down the screen (never less than 80 px, so a very short
 * viewport still has one): the heading just above that line is the one the reader is reading, not the
 * one scrolled past the very top.
 */
export function useActiveHeading(
  headings: ArticleHeading[],
): string | undefined {
  const [active, setActive] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (typeof document === 'undefined' || headings.length === 0) return

    let frame = 0

    const measure = () => {
      frame = 0

      const positions: HeadingPosition[] = []

      for (const heading of headings) {
        const element = document.getElementById(heading.id)

        if (element === null) continue

        positions.push({
          id: heading.id,
          top: element.getBoundingClientRect().top + window.scrollY,
        })
      }

      const line = window.scrollY + Math.max(80, window.innerHeight * 0.25)
      const next = activeHeading(positions, line)

      // Same value, same render: without this every scroll frame that changes nothing still costs a
      // React pass through every link in the list.
      setActive((current) => (current === next ? current : next))
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(measure)
    }

    // On the next frame rather than synchronously: measuring inside the effect body would set state
    // during the commit, which cascades a second render for a value the browser cannot have settled yet.
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [headings])

  return headings.length === 0 ? undefined : active
}
