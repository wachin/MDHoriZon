import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LanguageProvider } from '../i18n/provider'
import { PrivacyPage } from './PrivacyPage'

describe('the privacy page', () => {
  it('renders the English policy, naming the services the site actually uses', () => {
    render(<PrivacyPage base="/MDHoriZon/" />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Privacy and cookies/ }),
    ).toBeDefined()

    const text = document.body.textContent ?? ''

    for (const word of [
      'Disqus',
      'Google AdSense',
      'GitHub Pages',
      'Reject all',
      'Cookie settings',
      'mdhorizon:theme',
      'mdhorizon:reading',
      'mdhorizon:consent',
      'FCCDCF',
      'dsq__u',
      'google_ama_config',
      'GPL-3.0',
    ]) {
      expect(text).toContain(word)
    }
    // The old notice flag was replaced by the consent record.
    expect(text).not.toContain('mdhorizon:notice-accepted')

    // The policy names the controller and links the contact address in the rights and contact sections.
    const mails = screen.getAllByRole('link', {
      name: 'linuxfrontier@proton.me',
    })

    expect(mails.length).toBeGreaterThanOrEqual(2)
    for (const mail of mails) {
      expect(mail.getAttribute('href')).toBe('mailto:linuxfrontier@proton.me')
    }
  })

  it('renders the Spanish policy', () => {
    render(
      <LanguageProvider language="es">
        <PrivacyPage base="/MDHoriZon/" />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /Privacidad y cookies/ }),
    ).toBeDefined()
    expect(document.body.textContent).toContain('Tu elección')
    expect(document.body.textContent).toContain('Aceptar todo')
    expect(document.body.textContent).toContain('Configurar cookies')
    expect(document.body.textContent).toContain('analítica')
    expect(document.body.textContent).toContain('sin conexión')
    expect(document.body.textContent).toContain('mdhorizon:consent')
  })
})
