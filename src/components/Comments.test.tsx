import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LanguageProvider } from '../i18n/provider'
import { Comments } from './Comments'

afterEach(() => {
  for (const script of document.querySelectorAll('script')) {
    if ((script.getAttribute('src') ?? '').includes('disqus')) script.remove()
  }
  delete window.DISQUS
  delete window.disqus_config
  vi.unstubAllEnvs()
})

describe('the Disqus comments', () => {
  it('renders nothing and requests nothing without a shortname', () => {
    const { container } = render(<Comments identifier="a" />)

    expect(container.innerHTML).toBe('')
    expect(document.querySelector('script[src*="disqus"]')).toBeNull()
  })

  it('renders the thread and loads the embed script with the shortname', () => {
    vi.stubEnv('VITE_DISQUS_SHORTNAME', 'mdhorizon-test')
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
