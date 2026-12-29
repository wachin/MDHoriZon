import { fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '../i18n/provider'
import { NOTICE_STORAGE_KEY, PrivacyNotice } from './PrivacyNotice'

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('the privacy notice', () => {
  it('appears on a first visit with the explanation, the privacy link and the OK button', () => {
    render(<PrivacyNotice base="/MDHoriZon/" />)

    const notice = screen.getByRole('region', {
      name: 'Cookie and local storage notice',
    })

    expect(notice.textContent).toContain(
      'no tracking or analytics cookies of its own',
    )
    expect(
      screen
        .getByRole('link', { name: 'More information' })
        .getAttribute('href'),
    ).toBe('/MDHoriZon/en/privacy/')
    expect(screen.getByRole('button', { name: 'Got it' })).toBeDefined()
  })

  it('disappears for good once dismissed', () => {
    const { unmount } = render(<PrivacyNotice base="/MDHoriZon/" />)

    fireEvent.click(screen.getByRole('button', { name: 'Got it' }))

    expect(
      screen.queryByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeNull()
    expect(window.localStorage.getItem(NOTICE_STORAGE_KEY)).toBe('1')

    // A second visit: the flag is stored, so it is not shown again.
    unmount()
    render(<PrivacyNotice base="/MDHoriZon/" />)
    expect(
      screen.queryByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeNull()
  })

  it('stays hidden when the acceptance flag is already stored', () => {
    window.localStorage.setItem(NOTICE_STORAGE_KEY, '1')
    render(<PrivacyNotice base="/MDHoriZon/" />)

    expect(
      screen.queryByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeNull()
  })

  it('speaks the language of the page (Spanish)', () => {
    render(
      <LanguageProvider language="es">
        <PrivacyNotice base="/MDHoriZon/" />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('region', {
        name: 'Aviso de cookies y almacenamiento local',
      }),
    ).toBeDefined()
    expect(document.body.textContent).toContain(
      'no usa cookies propias de seguimiento ni analítica',
    )
    expect(
      screen
        .getByRole('link', { name: 'Más información' })
        .getAttribute('href'),
    ).toBe('/MDHoriZon/es/privacy/')
    expect(screen.getByRole('button', { name: 'Entendido' })).toBeDefined()
  })

  it('is not part of the prerendered HTML, so a static page cannot leak it', () => {
    // `localStorage` does not exist while the pages are built; the notice appears after mounting.
    expect(renderToString(<PrivacyNotice base="/MDHoriZon/" />)).toBe('')
  })

  it('shows anyway when the browser blocks storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    render(<PrivacyNotice base="/MDHoriZon/" />)

    expect(
      screen.getByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeDefined()
  })
})
