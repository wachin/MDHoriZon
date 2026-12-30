import { readFileSync } from 'node:fs'
import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  acceptAllConsent,
  rejectAllConsent,
  resetConsentState,
  saveConsentChoices,
} from '../core/consent/consent'
import { AdSenseScript } from './AdSenseScript'

const script = (): HTMLScriptElement | null =>
  document.querySelector('script[src*="adsbygoogle.js"]')

beforeEach(() => {
  localStorage.clear()
  resetConsentState()
})

afterEach(() => {
  script()?.remove()
  resetConsentState()
})

describe('the AdSense script', () => {
  it('has no static AdSense tag: the head only injects it when a stored consent allows ads', () => {
    const html = readFileSync('index.html', 'utf8')

    expect(html).not.toMatch(/<script[^>]+src="[^"]*adsbygoogle\.js/)
    expect(html).toContain("localStorage.getItem('mdhorizon:consent')")
    expect(html).toContain('consent.version === 1')
    expect(html).toContain('consent.ads === true')
    expect(html).toContain('180 * 24 * 60 * 60 * 1000')
    expect(html).toContain('adsbygoogle.js?client=')
  })

  it('loads nothing before the visitor chooses', () => {
    render(<AdSenseScript />)

    expect(script()).toBeNull()
  })

  it('loads nothing when advertising was rejected', () => {
    rejectAllConsent()
    render(<AdSenseScript />)

    expect(script()).toBeNull()
  })

  it('loads AdSense when advertising is allowed, with the account client and anonymous CORS', () => {
    saveConsentChoices({ ads: true, comments: false })
    render(<AdSenseScript />)

    expect(script()?.getAttribute('src')).toBe(
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4863216121197821',
    )
    expect(script()?.getAttribute('crossorigin')).toBe('anonymous')
    expect(script()?.async).toBe(true)
  })

  it('loads it once, as soon as the visitor accepts', () => {
    const { rerender } = render(<AdSenseScript />)

    expect(script()).toBeNull()

    act(() => acceptAllConsent())
    rerender(<AdSenseScript />)

    expect(
      document.querySelectorAll('script[src*="adsbygoogle.js"]'),
    ).toHaveLength(1)

    rerender(<AdSenseScript />)

    expect(
      document.querySelectorAll('script[src*="adsbygoogle.js"]'),
    ).toHaveLength(1)
  })
})
