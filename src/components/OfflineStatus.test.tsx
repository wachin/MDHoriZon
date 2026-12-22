import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { OfflineStatus } from './OfflineStatus'

const setOnline = (value: boolean): void => {
  Object.defineProperty(navigator, 'onLine', { configurable: true, value })
}

afterEach(() => {
  setOnline(true)
})

describe('the offline notice', () => {
  it('is not shown while the device is online', () => {
    setOnline(true)
    render(<OfflineStatus />)

    expect(screen.queryByRole('status')).toBeNull()
  })

  it('is shown as a status region when the connection goes away', () => {
    setOnline(true)
    render(<OfflineStatus />)

    act(() => {
      setOnline(false)
      window.dispatchEvent(new Event('offline'))
    })

    expect(screen.getByRole('status').textContent).toBe(
      'Offline — showing the saved copy',
    )
  })

  it('disappears again when the connection comes back', () => {
    setOnline(false)
    render(<OfflineStatus />)

    expect(screen.getByRole('status')).toBeDefined()

    act(() => {
      setOnline(true)
      window.dispatchEvent(new Event('online'))
    })

    expect(screen.queryByRole('status')).toBeNull()
  })
})
