/**
 * Back to the top of a page that is being opened (Phase 7 — Navigation, "Scroll position handling").
 *
 * Instant on purpose: the reader asked for another page, not for a scroll animation. `behavior:
 * 'instant'` is what current engines honour; the two-argument form is the fallback for the older
 * WebViews the project targets, which may reject the options form.
 */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return

  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  } catch {
    window.scrollTo(0, 0)
  }
}
