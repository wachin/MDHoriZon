import { useEffect, useRef } from 'react'
import { readingProgress } from '../core/navigation/reading'

/**
 * A thin line at the top of the viewport that fills as the reader scrolls: the fraction of the
 * document already read.
 *
 * Three decisions in it that are deliberate:
 *
 * - **It writes `transform: scaleX(…)` to a ref, not state.** A scroll handler that re-rendered React
 *   would make reading slower than the bar is worth; scaling a composited layer is the cheapest thing
 *   the browser can do, and the DOM never changes size.
 * - **It is decorative.** The bar is `aria-hidden`: a screen reader has the document structure, and
 *   "43 % scrolled" announced on every scroll would be noise, not information.
 * - **It listens to `scroll` and `resize`, passive, one animation frame at a time.** A passive
 *   listener cannot delay scrolling, and coalescing to a frame means at most one measurement per
 *   frame.
 *
 * The measurement itself is `readingProgress` in the core, tested on its own.
 */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement

    let frame = 0

    const update = () => {
      frame = 0

      if (bar.current === null) return

      const progress = readingProgress(
        window.scrollY,
        root.scrollHeight,
        root.clientHeight,
      )

      bar.current.style.transform = `scaleX(${progress})`
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="reading-progress" aria-hidden="true">
      <div className="reading-progress-bar" ref={bar} />
    </div>
  )
}
