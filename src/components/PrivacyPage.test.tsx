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
      'mdhorizon:theme',
      'mdhorizon:reading',
      'mdhorizon:notice-accepted',
      'GPL-3.0',
    ]) {
      expect(text).toContain(word)
    }

    expect(
      screen
        .getByRole('link', { name: 'linuxfrontier@proton.me' })
        .getAttribute('href'),
    ).toBe('mailto:linuxfrontier@proton.me')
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
    expect(document.body.textContent).toContain('Analítica')
    expect(document.body.textContent).toContain('sin conexión')
  })
})
