import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { resetReadingState } from './core/navigation/reading-state'

const go = (path: string): void => {
  window.history.replaceState(null, '', path)
  render(<App />)
}

const hrefs = (selector: string): string[] =>
  [...document.querySelectorAll(selector)].map(
    (node) => node.getAttribute('href') ?? '',
  )

const switchLinks = (): Record<string, string | null> =>
  Object.fromEntries(
    [...document.querySelectorAll('.language-switcher a')].map((node) => [
      node.textContent,
      node.getAttribute('href'),
    ]),
  )

beforeEach(() => {
  window.history.replaceState(null, '', '/')
  localStorage.clear()
  resetReadingState()
})

describe('the language-separated site', { timeout: 30_000 }, () => {
  it('a search in /en/ never returns Spanish entries', () => {
    go('/en/search/?q=linux')

    const results = hrefs('.search-result-link')

    expect(results.length).toBeGreaterThan(0)
    expect(results.every((href) => href.startsWith('/en/'))).toBe(true)
    expect(results.some((href) => href.startsWith('/es/'))).toBe(false)
  })

  it('a search in /es/ never returns English entries', () => {
    go('/es/search/?q=linux')

    const results = hrefs('.search-result-link')

    expect(results.length).toBeGreaterThan(0)
    expect(results.every((href) => href.startsWith('/es/'))).toBe(true)
    expect(results.some((href) => href.startsWith('/en/'))).toBe(false)
  })

  it('the /en/ home shows only English articles, with the English interface', () => {
    go('/en/')

    const cards = hrefs('.index-card')

    expect(cards.length).toBeGreaterThan(0)
    expect(cards.every((href) => href.startsWith('/en/'))).toBe(true)
    expect(document.documentElement.lang).toBe('en')
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toMatch(/\/en\/$/)
  })

  it('the /es/ home shows only Spanish articles', () => {
    go('/es/')

    const cards = hrefs('.index-card')

    expect(cards.length).toBeGreaterThan(0)
    expect(cards.every((href) => href.startsWith('/es/'))).toBe(true)
  })

  it('the deployment root shows the Spanish home with its canonical at /es/', () => {
    go('/')

    const cards = hrefs('.index-card')

    expect(cards.length).toBeGreaterThan(0)
    expect(cards.every((href) => href.startsWith('/es/'))).toBe(true)
    expect(document.documentElement.lang).toBe('es')
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toMatch(/\/es\/$/)
  })

  it('the selector goes to the article’s translation when it has one', () => {
    go('/es/jack/20201005-instalar-jack-y-usar-kernel-rt/instalar-jack/')

    expect(switchLinks().EN).toBe(
      '/en/jack/20201005-instalar-jack-y-usar-kernel-rt/install-jack/',
    )
  })

  it('the selector goes to the other home on a page that is not an article', () => {
    go('/es/search/?q=linux')

    expect(switchLinks().EN).toBe('/en/')
  })

  it('an article shows its tags, linking to the tag search of its language', () => {
    go('/es/appimage/20260916-que-es-una-appimage/appimage/')

    const tags = [...document.querySelectorAll('.tag-sidebar .tag-chip')]
    const hrefs = tags.map((tag) => tag.getAttribute('href') ?? '')

    // The whole cloud of the language, not only the article's own tags.
    expect(tags.length).toBeGreaterThan(10)
    expect(hrefs.every((href) => href.startsWith('/es/search/'))).toBe(true)
    expect(hrefs.some((href) => href === '/es/search/?q=linux')).toBe(true)
  })

  it('the English article shows its tags linking to the English search', () => {
    go('/en/appimage/20260916-what-is-an-appimage/appimage/')

    const tags = [...document.querySelectorAll('.tag-sidebar .tag-chip')]
    const hrefs = tags.map((tag) => tag.getAttribute('href') ?? '')

    expect(tags.length).toBeGreaterThan(10)
    expect(hrefs.every((href) => href.startsWith('/en/search/'))).toBe(true)
    expect(hrefs.some((href) => href === '/en/search/?q=linux')).toBe(true)
  })

  it('the site name links to the active home and the selector marks the active language', () => {
    go('/en/')

    expect(document.querySelector('.site-title a')?.getAttribute('href')).toBe(
      '/en/',
    )

    const current = document.querySelector(
      '.language-switcher a[aria-current="true"]',
    )

    expect(current?.textContent).toBe('EN')
    expect(current?.getAttribute('href')).toBe('/en/')
  })
})
