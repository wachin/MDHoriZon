import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { resetReadingState } from './core/navigation/reading-state'
import { resetConsentState } from './core/consent/consent'
import { loadBundledContent } from './core/content/bundled'
import { normalizeForSearch } from './core/content/search'

const go = (path: string): void => {
  cleanup()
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
  resetConsentState()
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
    expect(hrefs.some((href) => href === '/es/search/?tag=linux')).toBe(true)
  })

  it('the English article shows its tags linking to the English search', () => {
    go('/en/appimage/20260916-what-is-an-appimage/appimage/')

    const tags = [...document.querySelectorAll('.tag-sidebar .tag-chip')]
    const hrefs = tags.map((tag) => tag.getAttribute('href') ?? '')

    expect(tags.length).toBeGreaterThan(10)
    expect(hrefs.every((href) => href.startsWith('/en/search/'))).toBe(true)
    expect(hrefs.some((href) => href === '/en/search/?tag=linux')).toBe(true)
  })

  it('an article shows its language’s history after the related articles; the button reveals the rest', () => {
    go('/es/appimage/20260916-que-es-una-appimage/appimage/')

    const related = document.querySelector('.related')
    const block = document.querySelector('.history-block')

    expect(block).not.toBeNull()
    expect(
      (related?.compareDocumentPosition(block!) ?? 0) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(block?.textContent).toContain('Historia de esta página')
    expect(block?.textContent).not.toContain('Cuando supe que el Gobierno')

    fireEvent.click(screen.getByRole('button', { name: /Leer más/ }))

    expect(block?.textContent).toContain('Cuando supe que el Gobierno')
  })

  it('the English article shows the English history', () => {
    go('/en/appimage/20260916-what-is-an-appimage/appimage/')

    const block = document.querySelector('.history-block')

    expect(block?.textContent).toContain('History of this page')

    fireEvent.click(screen.getByRole('button', { name: /Read more/ }))

    expect(block?.textContent).toContain(
      'When I learned that President Rafael Correa',
    )
  })

  it('the history page itself does not repeat the history block', () => {
    go('/es/varios/20190801-historia-de-esta-pagina/historia-de-esta-pagina/')

    expect(document.querySelector('.history-block')).toBeNull()
  })

  it('a tag opens only the articles of its language that carry it — including a two-word tag', () => {
    const content = loadBundledContent()
    const expected = content.articles.filter(
      (article) =>
        article.language === 'es' &&
        article.tags.some(
          (tag) => normalizeForSearch(tag) === normalizeForSearch('linux'),
        ),
    ).length

    go('/es/search/?tag=linux')

    const results = [...document.querySelectorAll('.search-result-link')]

    expect(results).toHaveLength(expected)
    expect(
      results.every((link) =>
        (link.getAttribute('href') ?? '').startsWith('/es/'),
      ),
    ).toBe(true)
    expect(
      document.querySelector('.search [role="status"]')?.textContent,
    ).toContain('etiqueta')
  })

  it('a two-word tag lists exactly its tagged articles', () => {
    const content = loadBundledContent()
    const expected = content.articles.filter(
      (article) =>
        article.language === 'es' &&
        article.tags.some(
          (tag) =>
            normalizeForSearch(tag) === normalizeForSearch('diseño gráfico'),
        ),
    ).length

    expect(expected).toBeGreaterThan(0)

    go(`/es/search/?tag=${encodeURIComponent('diseño gráfico')}`)

    expect(document.querySelectorAll('.search-result-link')).toHaveLength(
      expected,
    )
  })

  it('an article’s header shows its tags where the Save button was', () => {
    go('/es/appimage/20260916-que-es-una-appimage/appimage/')

    expect(document.querySelector('.bookmark-button')).toBeNull()

    const tags = [
      ...document.querySelectorAll(
        '.article-meta .article-tags-line .tag-chip',
      ),
    ]

    expect(tags.length).toBeGreaterThan(0)
    expect(
      tags.every((tag) =>
        (tag.getAttribute('href') ?? '').startsWith('/es/search/?tag='),
      ),
    ).toBe(true)
  })

  it('every page ends with the footer links to the author’s sites', () => {
    go('/es/appimage/20260916-que-es-una-appimage/appimage/')

    const footer = document.querySelector('footer.site-footer')

    expect(footer).not.toBeNull()
    expect(
      footer?.querySelector('a[href="https://x.com/wachin_id"]'),
    ).not.toBeNull()
    expect(
      footer?.querySelector('a[href="mailto:linuxfrontier@proton.me"]'),
    ).not.toBeNull()
    expect(
      footer?.querySelector('a[href="/es/"]')?.getAttribute('aria-label'),
    ).toBe('Sitio web')
  })

  it('the author byline appears after the date and links to the history of the active language', () => {
    go('/es/appimage/20260916-que-es-una-appimage/appimage/')

    const es = document.querySelector('.article-meta-line')

    expect(es?.textContent).toBe(
      'AppImage · 16 de septiembre de 2026 - Por Washington Indacochea Delgado',
    )
    expect(es?.querySelector('a')?.getAttribute('href')).toBe(
      '/es/varios/20190801-historia-de-esta-pagina/historia-de-esta-pagina/',
    )
    expect(es?.querySelector('a')?.textContent).toBe(
      'Washington Indacochea Delgado',
    )

    go('/en/appimage/20260916-what-is-an-appimage/appimage/')

    const en = document.querySelector('.article-meta-line')

    expect(en?.textContent).toBe(
      'AppImage · September 16, 2026 - By Washington Indacochea Delgado',
    )
    expect(en?.querySelector('a')?.getAttribute('href')).toBe(
      '/en/miscellaneous/20190801-history-of-this-page/history-of-this-page/',
    )
  })

  it('the privacy page is served in both languages and from the root alias', () => {
    go('/es/privacy/')

    expect(document.querySelector('#main-content h1')?.textContent).toContain(
      'Privacidad y cookies',
    )
    expect(document.title).toBe('Privacidad y cookies — MDHoriZon')
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toMatch(/\/es\/privacy\/$/)
    expect(document.querySelector('.history-block')).toBeNull()
    expect(document.querySelector('.comments')).toBeNull()
    expect(
      document.querySelector('.footer-legal a')?.getAttribute('href'),
    ).toBe('/es/privacy/')
    expect(document.querySelector('.footer-legal')?.textContent).toContain(
      '© 2027 Washington Indacochea Delgado · GPL-3.0',
    )

    go('/en/privacy/')

    expect(document.querySelector('#main-content h1')?.textContent).toContain(
      'Privacy and cookies',
    )
    expect(document.title).toBe('Privacy and cookies — MDHoriZon')
    expect(
      document.querySelector('.footer-legal a')?.getAttribute('href'),
    ).toBe('/en/privacy/')

    go('/privacy/')

    expect(document.querySelector('#main-content h1')?.textContent).toContain(
      'Privacidad y cookies',
    )
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toMatch(/\/es\/privacy\/$/)
  })

  it('the language selector takes the privacy page to the other language’s privacy page', () => {
    go('/es/privacy/')

    expect(
      document.querySelector('.language-switcher a[href="/en/privacy/"]'),
    ).not.toBeNull()

    go('/en/privacy/')

    expect(
      document.querySelector('.language-switcher a[href="/es/privacy/"]'),
    ).not.toBeNull()
  })

  it('the site name links to the deployment root, and the selector marks the active language', () => {
    go('/en/')

    // The author asked the name to go to https://wachin.github.io/MDHoriZon/ (the root in tests).
    expect(document.querySelector('.site-title a')?.getAttribute('href')).toBe(
      '/',
    )
    expect(
      document
        .querySelector('.site-title-full')
        ?.textContent?.replace(/\s+/g, ' '),
    ).toBe('Proyecto Facilitar el Software Libre en el Ecuador')
    expect(document.querySelector('.site-title-short')?.textContent).toBe(
      'PFSLE',
    )

    const current = document.querySelector(
      '.language-switcher a[aria-current="true"]',
    )

    expect(current?.textContent).toBe('EN')
    expect(current?.getAttribute('href')).toBe('/en/')
  })
})
