import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { currentConsentState, resetConsentState } from '../core/consent/consent'
import { LanguageProvider } from '../i18n/provider'
import { Footer } from './Footer'

beforeEach(() => {
  localStorage.clear()
  resetConsentState()
})

afterEach(() => {
  resetConsentState()
})

describe('the footer', () => {
  it('links each social network and the repository as icons, in a new tab', () => {
    render(<Footer base="/MDHoriZon/" />)

    const expected: Array<[string, string]> = [
      ['X (Twitter)', 'https://x.com/wachin_id'],
      ['Facebook', 'https://www.facebook.com/wachin.id'],
      ['Instagram', 'https://www.instagram.com/washington_indacochea/'],
      ['YouTube', 'https://www.youtube.com/@WashingtonIndacocheaDeldago'],
      ['GitHub', 'https://github.com/wachin/MDHoriZon'],
    ]

    for (const [name, href] of expected) {
      const link = screen.getByRole('link', { name })

      expect(link.getAttribute('href')).toBe(href)
      expect(link.getAttribute('target')).toBe('_blank')
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
      expect(link.getAttribute('title')).toBe(name)
      expect(link.querySelector('svg')?.getAttribute('aria-hidden')).toBe(
        'true',
      )
    }
  })

  it('links the email and the site, both named for the reader', () => {
    render(<Footer base="/MDHoriZon/" />)

    const mail = screen.getByRole('link', {
      name: 'Email: linuxfrontier@proton.me',
    })

    expect(mail.getAttribute('href')).toBe('mailto:linuxfrontier@proton.me')

    const site = screen.getByRole('link', { name: 'Website' })

    expect(site.getAttribute('href')).toBe('/MDHoriZon/en/')
    expect(site.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('speaks Spanish and points to the Spanish home when that is the active language', () => {
    render(
      <LanguageProvider language="es">
        <Footer base="/MDHoriZon/" />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('link', {
        name: 'Correo electrónico: linuxfrontier@proton.me',
      }),
    ).toBeDefined()
    expect(
      screen.getByRole('link', { name: 'Sitio web' }).getAttribute('href'),
    ).toBe('/MDHoriZon/es/')
    expect(
      screen.getByRole('navigation', { name: 'Redes sociales y contacto' }),
    ).toBeDefined()
  })

  it('shows the copyright line and the privacy link under the icons', () => {
    render(<Footer base="/MDHoriZon/" />)

    const legal = document.querySelector('.footer-legal')

    expect(legal?.textContent).toContain(
      '© 2027 Washington Indacochea Delgado · GPL-3.0 |',
    )
    expect(
      screen
        .getByRole('link', { name: 'Privacy and cookies' })
        .getAttribute('href'),
    ).toBe('/MDHoriZon/en/privacy/')
  })

  it('offers "Cookie settings" next to the privacy link and opens the consent panel', () => {
    render(<Footer base="/MDHoriZon/" />)

    const button = screen.getByRole('button', { name: 'Cookie settings' })

    expect(document.querySelector('.footer-legal')?.contains(button)).toBe(true)

    fireEvent.click(button)

    expect(currentConsentState().panel).toBe('choice')
  })
})
