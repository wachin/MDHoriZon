import { act, fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '../i18n/provider'
import {
  CONSENT_STORAGE_KEY,
  openConsent,
  resetConsentState,
  reloadPageAfterConsentChange,
} from '../core/consent/consent'
import { PrivacyNotice } from './PrivacyNotice'

vi.mock('../core/consent/consent', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('../core/consent/consent')>()

  return { ...actual, reloadPageAfterConsentChange: vi.fn() }
})

const stored = (): Record<string, unknown> | null =>
  JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) ?? 'null') as Record<
    string,
    unknown
  > | null

beforeEach(() => {
  localStorage.clear()
  resetConsentState()
  vi.mocked(reloadPageAfterConsentChange).mockClear()
})

afterEach(() => {
  vi.restoreAllMocks()
  resetConsentState()
})

describe('the cookie consent panel', () => {
  it('asks on a first visit: explanation, privacy link, accept, reject and configure', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    const panel = screen.getByRole('region', { name: 'Cookie consent' })

    expect(panel.textContent).toContain('With your permission')
    expect(panel.textContent).toContain('Google AdSense advertising')
    expect(panel.textContent).toContain('Disqus comments')
    expect(
      screen
        .getByRole('link', { name: 'More information' })
        .getAttribute('href'),
    ).toBe('/MDHoriZon/en/privacy/')
    expect(screen.getByRole('button', { name: 'Accept all' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Reject all' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Configure' })).toBeDefined()
    // Nothing is pre-ticked and no third-party switch is shown until asked.
    expect(screen.queryByRole('checkbox')).toBeNull()
  })

  it('accepts everything, remembers it and does not ask again', () => {
    const { unmount } = render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    fireEvent.click(screen.getByRole('button', { name: 'Accept all' }))

    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
    expect(stored()).toMatchObject({
      version: 1,
      necessary: true,
      ads: true,
      comments: true,
    })
    // Accepting advertising reloads once so AdSense loads at the top of the page.
    expect(reloadPageAfterConsentChange).toHaveBeenCalledTimes(1)

    // A later visit: the stored choice closes the panel without asking.
    unmount()
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)
    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
  })

  it('rejects everything: the choice is stored, nothing is accepted and the page is not reloaded', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    fireEvent.click(screen.getByRole('button', { name: 'Reject all' }))

    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
    expect(stored()).toMatchObject({ ads: false, comments: false })
    expect(reloadPageAfterConsentChange).not.toHaveBeenCalled()
  })

  it('lets the visitor choose per service in the settings view', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    fireEvent.click(screen.getByRole('button', { name: 'Configure' }))

    expect(
      screen.getByRole('heading', { level: 2, name: 'Cookie settings' }),
    ).toBeDefined()

    const necessary = screen.getByRole('checkbox', {
      name: /Necessary storage/,
    }) as HTMLInputElement
    const ads = screen.getByRole('checkbox', {
      name: /Advertising/,
    }) as HTMLInputElement
    const comments = screen.getByRole('checkbox', {
      name: /Comments/,
    }) as HTMLInputElement

    expect(necessary.checked).toBe(true)
    expect(necessary.disabled).toBe(true)
    expect(ads.checked).toBe(false)
    expect(comments.checked).toBe(false)

    fireEvent.click(ads)
    fireEvent.click(screen.getByRole('button', { name: 'Save preferences' }))

    expect(stored()).toMatchObject({ ads: true, comments: false })
    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
    // Advertising was turned on, so the page reloads to load AdSense at the top.
    expect(reloadPageAfterConsentChange).toHaveBeenCalledTimes(1)
  })

  it('reopens from the footer in settings, pre-filled, and reloads when a choice is withdrawn', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)
    fireEvent.click(screen.getByRole('button', { name: 'Accept all' }))
    vi.mocked(reloadPageAfterConsentChange).mockClear()

    act(() => openConsent())

    const ads = screen.getByRole('checkbox', {
      name: /Advertising/,
    }) as HTMLInputElement
    const comments = screen.getByRole('checkbox', {
      name: /Comments/,
    }) as HTMLInputElement

    expect(ads.checked).toBe(true)
    expect(comments.checked).toBe(true)

    fireEvent.click(ads)
    fireEvent.click(screen.getByRole('button', { name: 'Save preferences' }))

    expect(stored()).toMatchObject({ ads: false, comments: true })
    expect(reloadPageAfterConsentChange).toHaveBeenCalledTimes(1)
  })

  it('closes the settings without changes when a choice exists', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)
    fireEvent.click(screen.getByRole('button', { name: 'Reject all' }))

    act(() => openConsent())
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
    expect(stored()).toMatchObject({ ads: false, comments: false })
    expect(reloadPageAfterConsentChange).not.toHaveBeenCalled()
  })

  it('goes back to the first prompt from the settings before any choice exists', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    fireEvent.click(screen.getByRole('button', { name: 'Configure' }))
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(
      screen.getByRole('heading', { level: 2, name: 'Privacy and cookies' }),
    ).toBeDefined()
    expect(screen.getByRole('button', { name: 'Accept all' })).toBeDefined()
  })

  it('speaks the language of the page (Spanish)', () => {
    render(
      <LanguageProvider language="es">
        <PrivacyNotice base="/MDHoriZon/" autoOpen />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('region', { name: 'Consentimiento de cookies' }),
    ).toBeDefined()
    expect(document.body.textContent).toContain('Con tu permiso')
    expect(
      screen
        .getByRole('link', { name: 'Más información' })
        .getAttribute('href'),
    ).toBe('/MDHoriZon/es/privacy/')
    expect(screen.getByRole('button', { name: 'Aceptar todo' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Rechazar todo' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'Configurar' })).toBeDefined()
  })

  it('does not open by itself on the privacy page, but can be opened there', () => {
    render(<PrivacyNotice base="/MDHoriZon/" autoOpen={false} />)

    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()

    act(() => openConsent())

    expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeDefined()
  })

  it('is not part of the prerendered HTML, so a static page cannot leak it', () => {
    // `localStorage` does not exist while the pages are built; the panel appears after mounting.
    expect(renderToString(<PrivacyNotice base="/MDHoriZon/" autoOpen />)).toBe(
      '',
    )
  })

  it('shows anyway when the browser blocks storage, and reject still closes it', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    render(<PrivacyNotice base="/MDHoriZon/" autoOpen />)

    expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeDefined()

    fireEvent.click(screen.getByRole('button', { name: 'Reject all' }))

    expect(screen.queryByRole('region', { name: 'Cookie consent' })).toBeNull()
  })
})
