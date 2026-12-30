import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '../i18n/provider'
import {
  currentConsentState,
  resetConsentState,
  saveConsentChoices,
} from '../core/consent/consent'
import { Comments } from './Comments'

const allowComments = (): void =>
  saveConsentChoices({ ads: false, comments: true })

beforeEach(() => {
  localStorage.clear()
  resetConsentState()
})

afterEach(() => {
  for (const script of document.querySelectorAll('script')) {
    if ((script.getAttribute('src') ?? '').includes('disqus')) script.remove()
  }
  delete window.DISQUS
  delete window.disqus_config
  resetConsentState()
  vi.unstubAllEnvs()
})

describe('the Disqus comments', () => {
  it('renders nothing and requests nothing without a shortname', () => {
    const { container } = render(<Comments identifier="a" />)

    expect(container.innerHTML).toBe('')
    expect(document.querySelector('script[src*="disqus"]')).toBeNull()
  })

  it('does not load Disqus until the visitor allows comments', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
    const { container } = render(<Comments identifier="a" />)

    expect(
      screen.getByRole('region', { name: 'Comments' }).textContent,
    ).toContain('Comments use Disqus')
    expect(screen.getByRole('button', { name: 'Load comments' })).toBeDefined()
    expect(
      screen.getByRole('button', { name: 'Cookie settings' }),
    ).toBeDefined()
    expect(container.querySelector('#disqus_thread')).toBeNull()
    expect(document.querySelector('script[src*="disqus"]')).toBeNull()
  })

  it('lets the reader allow comments from the placeholder without accepting ads', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
    const { container } = render(<Comments identifier="a" />)

    fireEvent.click(screen.getByRole('button', { name: 'Load comments' }))

    expect(container.querySelector('#disqus_thread')).not.toBeNull()
    expect(
      document.querySelector('script[src*="disqus"]')?.getAttribute('src'),
    ).toBe('https://mdhorizon-test.disqus.com/embed.js')
    expect(currentConsentState().decision).toMatchObject({
      ads: false,
      comments: true,
    })
    expect(currentConsentState().panel).toBe('none')
  })

  it('opens the cookie settings from the placeholder', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
    render(<Comments identifier="a" />)

    fireEvent.click(screen.getByRole('button', { name: 'Cookie settings' }))

    expect(currentConsentState().panel).toBe('settings')
  })

  it('renders the thread and loads the embed script once comments are allowed', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
    allowComments()
    const { container } = render(
      <Comments identifier="ES/Varios/2019-uno/uno" />,
    )

    expect(container.querySelector('#disqus_thread')).not.toBeNull()
    expect(
      document.querySelector('script[src*="disqus"]')?.getAttribute('src'),
    ).toBe('https://mdhorizon-test.disqus.com/embed.js')

    const target: Record<string, unknown> = {}

    ;(window.disqus_config as (this: Record<string, unknown>) => void).call(
      target,
    )

    expect((target.page as Record<string, string>).identifier).toBe(
      'ES/Varios/2019-uno/uno',
    )
    expect(target.language).toBe('en')
  })

  it('follows the active language and resets the thread on navigation', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
    allowComments()
    const reset = vi.fn()
    window.DISQUS = { reset }
    const { rerender } = render(
      <LanguageProvider language="es">
        <Comments identifier="a" />
      </LanguageProvider>,
    )

    expect(reset).toHaveBeenCalledTimes(1)

    rerender(
      <LanguageProvider language="es">
        <Comments identifier="b" />
      </LanguageProvider>,
    )

    expect(reset).toHaveBeenCalledTimes(2)

    const target: Record<string, unknown> = {}

    ;(window.disqus_config as (this: Record<string, unknown>) => void).call(
      target,
    )

    expect((target.page as Record<string, string>).identifier).toBe('b')
    expect(target.language).toBe('es')
  })
})
