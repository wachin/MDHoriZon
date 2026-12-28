import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { buildRoutes } from '../core/content/urls'
import {
  applyHead,
  articleHead,
  headToHtml,
  indexHead,
  privacyHead,
} from './head'
import { buildRobotsText, buildSitemap } from './sitemap'

const origins = { base: '/MDHoriZon/', origin: 'https://example.test' }

const article = readArticle({
  path: 'ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md',
  text: '---\ndescription: "Una AppImage se ejecuta sin instalar."\ntags:\n  - appimage\n---\n# Qué es una AppImage\n\nTexto.\n',
})
const alternate = readArticle({
  path: 'EN/AppImage/20260916-What-is-an-AppImage/AppImage.md',
  text: '# What is an AppImage\n\nText.\n',
})
const routes = buildRoutes([article, alternate])

const attr = (
  tags: { attrs: Record<string, string> }[],
  name: string,
  value: string,
) => tags.find((tag) => tag.attrs[name] === value)

describe('the page head', () => {
  it('describes a language home: canonical, Open Graph and the language alternates', () => {
    const es = indexHead(origins, 'es')

    expect(es.canonical).toBe('https://example.test/MDHoriZon/es/')
    expect(es.lang).toBe('es')
    expect(attr(es.tags, 'rel', 'canonical')?.attrs.href).toBe(es.canonical)
    expect(attr(es.tags, 'property', 'og:type')?.attrs.content).toBe('website')
    expect(attr(es.tags, 'hreflang', 'en')?.attrs.href).toBe(
      'https://example.test/MDHoriZon/en/',
    )
    expect(attr(es.tags, 'hreflang', 'x-default')?.attrs.href).toBe(
      es.canonical,
    )

    const en = indexHead(origins, 'en')

    expect(en.canonical).toBe('https://example.test/MDHoriZon/en/')
    expect(en.lang).toBe('en')
    expect(en.title).not.toBe(es.title)
  })

  it('describes an article: its title, language, description, canonical and og:image', () => {
    const head = articleHead(article, origins, routes)

    expect(head.title).toBe('Qué es una AppImage — MDHoriZon')
    expect(head.lang).toBe('es')
    expect(head.canonical).toBe(
      'https://example.test/MDHoriZon/es/appimage/20260916-que-es-una-appimage/appimage/',
    )
    expect(attr(head.tags, 'name', 'description')?.attrs.content).toBe(
      'Una AppImage se ejecuta sin instalar.',
    )
    expect(attr(head.tags, 'property', 'og:type')?.attrs.content).toBe(
      'article',
    )
    expect(attr(head.tags, 'property', 'og:image')?.attrs.content).toBe(
      'https://example.test/MDHoriZon/images/default-cover.webp',
    )
    expect(attr(head.tags, 'hreflang', 'es')?.attrs.href).toBe(head.canonical)
  })

  it('adds the other language when the entry declares one, and not otherwise', () => {
    const withAlternate = articleHead(article, origins, routes, alternate)

    expect(attr(withAlternate.tags, 'hreflang', 'en')?.attrs.href).toBe(
      'https://example.test/MDHoriZon/en/appimage/20260916-what-is-an-appimage/appimage/',
    )
    expect(
      attr(articleHead(article, origins, routes).tags, 'hreflang', 'en'),
    ).toBeUndefined()
  })

  it('turns the head into HTML with every attribute value escaped', () => {
    const html = headToHtml(articleHead(article, origins, routes, alternate))

    expect(html).toContain(
      '<link rel="canonical" href="https://example.test/MDHoriZon/es/',
    )
    // Quotes in an attribute value cannot close the attribute.
    const quoted = readArticle({
      path: 'ES/x/20260101-a/a.md',
      text: '---\ndescription: "a \\"quoted\\" phrase"\n---\n# A\n\nText.\n',
    })
    expect(
      headToHtml(articleHead(quoted, origins, buildRoutes([quoted]))),
    ).toContain('content="a &quot;quoted&quot; phrase"')
  })

  it('applies a head to the document and replaces only what it owns', () => {
    const managed = document.createElement('meta')
    managed.setAttribute('data-managed-head', '')
    managed.setAttribute('name', 'description')
    managed.setAttribute('content', 'stale')
    document.head.append(managed)

    const build = document.createElement('meta')
    build.setAttribute('name', 'theme-color')
    build.setAttribute('content', '#ffffff')
    document.head.append(build)

    applyHead(articleHead(article, origins, routes))

    expect(document.title).toBe('Qué es una AppImage — MDHoriZon')
    expect(document.documentElement.lang).toBe('es')
    expect(
      document.head.querySelectorAll('[data-managed-head]').length,
    ).toBeGreaterThan(3)
    expect(
      [...document.head.querySelectorAll('meta[name="description"]')].filter(
        (node) => node.getAttribute('content') === 'stale',
      ),
    ).toHaveLength(0)
    // The build's own tags are not touched by a navigation.
    expect(
      document.head.querySelector('meta[name="theme-color"]'),
    ).not.toBeNull()
  })
})

describe('the privacy page head', () => {
  it('has a canonical per language, with the two languages and x-default to Spanish', () => {
    const es = privacyHead(origins, 'es')

    expect(es.canonical).toBe('https://example.test/MDHoriZon/es/privacy/')
    expect(es.lang).toBe('es')
    expect(es.title).toBe('Privacidad y cookies — MDHoriZon')
    expect(attr(es.tags, 'hreflang', 'en')?.attrs.href).toBe(
      'https://example.test/MDHoriZon/en/privacy/',
    )
    expect(attr(es.tags, 'hreflang', 'x-default')?.attrs.href).toBe(
      es.canonical,
    )

    const en = privacyHead(origins, 'en')

    expect(en.canonical).toBe('https://example.test/MDHoriZon/en/privacy/')
    expect(en.lang).toBe('en')
    expect(en.title).toBe('Privacy and cookies — MDHoriZon')
  })

  it('adds the extra pages it is given to the sitemap', () => {
    const sitemap = buildSitemap(
      [article],
      origins,
      (item) => `es/${item.id}/`,
      [],
      ['/MDHoriZon/es/privacy/', '/MDHoriZon/en/privacy/'],
    )

    expect(sitemap).toContain(
      '<loc>https://example.test/MDHoriZon/es/privacy/</loc>',
    )
    expect(sitemap).toContain(
      '<loc>https://example.test/MDHoriZon/en/privacy/</loc>',
    )
    // The build's extra pages are the language pages, so the root alias is not listed.
    expect(sitemap).not.toContain(
      '<loc>https://example.test/MDHoriZon/privacy/</loc>',
    )
  })
})

describe('the sitemap and robots.txt', () => {
  it('lists the index and every article, with a lastmod from its date', () => {
    const sitemap = buildSitemap(
      [article],
      origins,
      (entry) => articleHead(entry, origins, routes).canonical,
      ['/MDHoriZon/es/', '/MDHoriZon/en/'],
    )

    expect(sitemap).toContain('<loc>https://example.test/MDHoriZon/es/</loc>')
    expect(sitemap).toContain('<loc>https://example.test/MDHoriZon/en/</loc>')
    // The deployment root is the same page as /es/ and is not a page of its own.
    expect(sitemap).not.toContain('<loc>https://example.test/MDHoriZon/</loc>')
    expect(sitemap).toContain('2026-09-16')
  })

  it('names the sitemap by its absolute address in robots.txt', () => {
    expect(buildRobotsText(origins)).toContain(
      'Sitemap: https://example.test/MDHoriZon/sitemap.xml',
    )
    expect(buildRobotsText(origins)).toContain('User-agent: *')
  })
})
