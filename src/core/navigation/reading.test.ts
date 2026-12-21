import { describe, expect, it } from 'vitest'
import { activeHeading, readingProgress } from './reading'

describe('reading progress', () => {
  it('is 0 at the top and 1 at the bottom', () => {
    expect(readingProgress(0, 3000, 1000)).toBe(0)
    expect(readingProgress(2000, 3000, 1000)).toBe(1)
  })

  it('is the fraction scrolled in between', () => {
    expect(readingProgress(1000, 3000, 1000)).toBe(0.5)
    expect(readingProgress(500, 3000, 1000)).toBe(0.25)
  })

  it('is 0 when the document cannot scroll, rather than a false 100 %', () => {
    expect(readingProgress(0, 800, 1000)).toBe(0)
    expect(readingProgress(0, 1000, 1000)).toBe(0)
  })

  it('never leaves the 0–1 range, whatever the browser reports', () => {
    // Rubber-band scrolling reports a negative offset on iOS; an overscroll can exceed the maximum.
    expect(readingProgress(-120, 3000, 1000)).toBe(0)
    expect(readingProgress(2500, 3000, 1000)).toBe(1)
  })
})

describe('the heading the reader is in', () => {
  const positions = [
    { id: 'one', top: 100 },
    { id: 'two', top: 600 },
    { id: 'three', top: 1200 },
  ]

  it('is undefined before the first heading', () => {
    expect(activeHeading(positions, 50)).toBeUndefined()
  })

  it('is the last heading that has passed the reading line', () => {
    expect(activeHeading(positions, 100)).toBe('one')
    expect(activeHeading(positions, 700)).toBe('two')
    expect(activeHeading(positions, 5000)).toBe('three')
  })

  it('keeps the heading just reached, not the one after it', () => {
    // The line falls between two headings: the reader is still inside the earlier one.
    expect(activeHeading(positions, 1199)).toBe('two')
  })

  it('is undefined for an empty document', () => {
    expect(activeHeading([], 500)).toBeUndefined()
  })
})
