import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ArticleHeading } from '../core/navigation/headings'
import { HeadingNavigator } from './HeadingNavigator'

const headings: ArticleHeading[] = [
  { id: 'one', text: 'First', level: 2 },
  { id: 'one-a', text: 'First child', level: 3 },
  { id: 'two', text: 'Second', level: 2 },
]

/**
 * Places the heading elements a real document would have, at known distances from the top.
 *
 * The navigator reads the ids `rehype-slug` produced, so the test has to create those elements: the
 * component measures what is in the document, it does not assume it.
 */
function placeDocument(tops: Record<string, number>): void {
  document.body.innerHTML = ''

  for (const [id, documentTop] of Object.entries(tops)) {
    const element = document.createElement('h2')

    element.id = id
    // A real rect is viewport-relative, so scrolling moves it: the component adds `scrollY` to recover
    // the document position. A stub that ignored scrolling would make the component look right for the
    // wrong reason.
    element.getBoundingClientRect = () => {
      const top = documentTop - window.scrollY

      return {
        top,
        bottom: top + 40,
        left: 0,
        right: 0,
        width: 0,
        height: 40,
        x: 0,
        y: top,
        toJSON: () => ({}),
      } as DOMRect
    }
    document.body.append(element)
  }

  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: 800,
  })
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('the heading navigator', () => {
  it('renders nothing when the document has fewer than two headings', () => {
    const { container } = render(
      <HeadingNavigator headings={[{ id: 'only', text: 'Only', level: 1 }]} />,
    )

    expect(container.innerHTML).toBe('')
  })

  it('is a navigation landmark built from the headings, nested by level', () => {
    render(<HeadingNavigator headings={headings} />)

    const nav = screen.getByRole('navigation', { name: 'Headings' })
    const links = [...nav.querySelectorAll('a')]

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#one',
      '#one-a',
      '#two',
    ])
    expect(
      links.map((link) => link.querySelector('.heading-label')?.textContent),
    ).toEqual(['First', 'First child', 'Second'])
    // The child sits inside the nested list of its parent, not beside it.
    expect(nav.querySelectorAll('ol ol a')).toHaveLength(1)
  })

  it('shows how many sub-headings a branch has, as an outline pane does', () => {
    render(<HeadingNavigator headings={headings} />)
    const nav = screen.getByRole('navigation', { name: 'Headings' })
    const counts = [...nav.querySelectorAll('.heading-count')]

    // "First" has one child ("First child"); the other two have none and carry no badge.
    expect(counts.map((count) => count.textContent)).toEqual(['1'])
    expect(counts[0].getAttribute('aria-hidden')).toBe('true')
    // The badge is decoration: the link's accessible name is still just the heading's text.
    expect(screen.getByRole('link', { name: 'First' })).toBeDefined()
  })

  it('marks the heading the reader is inside with aria-current', async () => {
    placeDocument({ one: 100, 'one-a': 400, two: 700 })
    render(<HeadingNavigator headings={headings} />)

    await waitFor(() => {
      expect(
        screen
          .getByRole('link', { name: 'First' })
          .getAttribute('aria-current'),
      ).toBe('location')
    })
    expect(
      screen.getByRole('link', { name: 'Second' }).getAttribute('aria-current'),
    ).toBeNull()
  })

  it('moves the mark as the reader scrolls', async () => {
    placeDocument({ one: 100, 'one-a': 400, two: 700 })
    render(<HeadingNavigator headings={headings} />)

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 })
    fireEvent.scroll(window)

    // Reading line is a quarter of the 800 px viewport, so 600 + 200 = 800: the reader is in "two".
    await waitFor(() => {
      expect(
        screen
          .getByRole('link', { name: 'Second' })
          .getAttribute('aria-current'),
      ).toBe('location')
    })
    expect(
      screen.getByRole('link', { name: 'First' }).getAttribute('aria-current'),
    ).toBeNull()
  })

  it('leaves no scroll listener behind', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<HeadingNavigator headings={headings} />)

    unmount()

    expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function))
    remove.mockRestore()
  })
})
