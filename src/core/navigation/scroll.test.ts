import { afterEach, describe, expect, it, vi } from 'vitest'
import { scrollToTop } from './scroll'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('scrollToTop', () => {
  it('scrolls to the top instantly', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

    scrollToTop()

    expect(scrollTo).toHaveBeenCalledWith({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  })

  it('falls back to the two-argument form when the options are rejected', () => {
    const scrollTo = vi
      .spyOn(window, 'scrollTo')
      .mockImplementationOnce(() => {
        throw new TypeError('options not supported')
      })
      .mockImplementation(() => {})

    scrollToTop()

    expect(scrollTo).toHaveBeenLastCalledWith(0, 0)
  })
})
