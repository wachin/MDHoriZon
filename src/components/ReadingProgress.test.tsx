import { fireEvent, render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ReadingProgress } from './ReadingProgress'

/**
 * The geometry jsdom does not provide.
 *
 * A real browser derives these from layout; here they are set directly so the component's arithmetic
 * — window.scrollY against the scrollable extent — is what is being tested, not the browser's.
 */
function setGeometry(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): void {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    value: scrollY,
  })
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  })
  Object.defineProperty(document.documentElement, 'clientHeight', {
    configurable: true,
    value: clientHeight,
  })
}

const barOf = (container: HTMLElement): HTMLElement => {
  const bar = container.querySelector<HTMLElement>('.reading-progress-bar')

  if (bar === null) throw new Error('no progress bar rendered')

  return bar
}

afterEach(() => {
  setGeometry(0, 0, 0)
})

describe('the reading progress bar', () => {
  it('is a decorative line, hidden from assistive technology', () => {
    const { container } = render(<ReadingProgress />)
    const track = container.querySelector('.reading-progress')

    // A screen reader has the document structure; "43 % scrolled" on every scroll is noise.
    expect(track?.getAttribute('aria-hidden')).toBe('true')
    expect(barOf(container)).toBeDefined()
  })

  it('is empty at the top of the document', async () => {
    setGeometry(0, 3000, 1000)
    const { container } = render(<ReadingProgress />)

    await waitFor(() => {
      expect(barOf(container).style.transform).toBe('scaleX(0)')
    })
  })

  it('fills in proportion to what has been scrolled', async () => {
    setGeometry(1000, 3000, 1000)
    const { container } = render(<ReadingProgress />)

    await waitFor(() => {
      expect(barOf(container).style.transform).toBe('scaleX(0.5)')
    })

    setGeometry(500, 3000, 1000)
    fireEvent.scroll(window)

    await waitFor(() => {
      expect(barOf(container).style.transform).toBe('scaleX(0.25)')
    })
  })

  it('reaches the end when the document is fully scrolled', async () => {
    setGeometry(2000, 3000, 1000)
    const { container } = render(<ReadingProgress />)

    await waitFor(() => {
      expect(barOf(container).style.transform).toBe('scaleX(1)')
    })
  })

  it('stays empty for a document that does not scroll', async () => {
    setGeometry(0, 900, 1000)
    const { container } = render(<ReadingProgress />)

    await waitFor(() => {
      // Not 100 %: a page that fits on screen has not been scrolled through.
      expect(barOf(container).style.transform).toBe('scaleX(0)')
    })
  })

  it('does not leave a scroll listener behind', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<ReadingProgress />)

    unmount()

    expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function))
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function))
    remove.mockRestore()
  })
})
