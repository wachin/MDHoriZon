import { describe, expect, it } from 'vitest'
import { readArticle } from './article'
import type { Article } from './article'
import {
  articleHref,
  articlePath,
  buildRoutes,
  coverUrl,
  documentUrlOf,
  resolveRoute,
  slugOf,
} from './urls'

const article = (path: string, text = '# Title\n\nText.\n'): Article =>
  readArticle({ path, text })

describe('slugs', () => {
  it('keeps a segment safe for a URL: accents gone, lowercase, hyphens', () => {
    expect(slugOf('20260414.2-Instalar-Android-Studio')).toBe('20260414-2-instalar-android-studio')
    expect(slugOf('Añadir reconocimiento al blog')).toBe('anadir-reconocimiento-al-blog')
    expect(slugOf('¿Qué es un LSP?')).toBe('que-es-un-lsp')
    expect(slugOf('  --x--  ')).toBe('x')
  })

  it('builds the path from the article id, segment by segment', () => {
    const entry = article('ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md')

    expect(articlePath(entry)).toBe('es/appimage/20260916-que-es-una-appimage/appimage')
  })
})

describe('routes', () => {
  const articles = [
    article('ES/Go/20260101-Uno/uno.md'),
    article('ES/Go/20260102-Dos/dos.md'),
    article('ES/Kwallet/x/README.md'),
  ]
  const routes = buildRoutes(articles)

  it('resolves the root to the index, with or without the base path', () => {
    expect(resolveRoute('/', '/', routes).kind).toBe('index')
    expect(resolveRoute('/MDHoriZon/', '/MDHoriZon/', routes).kind).toBe('index')
    expect(resolveRoute('/MDHoriZon', '/MDHoriZon/', routes).kind).toBe('index')
  })

  it('resolves an article path to its article', () => {
    const route = resolveRoute(
      '/es/go/20260101-uno/uno/',
      '/',
      routes,
    )

    expect(route.kind).toBe('article')
    if (route.kind === 'article') expect(route.article.id).toBe('ES/Go/20260101-Uno/uno')
  })

  it('works with the Pages base path and without a trailing slash', () => {
    const route = resolveRoute(
      '/MDHoriZon/es/go/20260101-uno/uno',
      '/MDHoriZon/',
      routes,
    )

    expect(route.kind).toBe('article')
  })

  it('resolves an unknown path to missing', () => {
    expect(resolveRoute('/es/nope/', '/', routes).kind).toBe('missing')
    expect(resolveRoute('/MDHoriZon/unknown/', '/MDHoriZon/', routes).kind).toBe('missing')
  })

  it('gives two articles that slugify the same distinct, deterministic paths', () => {
    const colliding = [
      article('ES/x/Anadir/uno.md'),
      article('ES/x/Añadir/dos.md'),
    ]
    const table = buildRoutes(colliding)
    const paths = [...table.pathOf.values()]

    expect(new Set(paths).size).toBe(2)
    // The same set gives the same paths whatever order it arrives in.
    expect([...buildRoutes([...colliding].reverse()).pathOf.values()].sort()).toEqual([...paths].sort())
  })

  it('makes an href from the base and the path', () => {
    const entry = articles[0]

    expect(articleHref(routes, entry, '/MDHoriZon/')).toBe(
      '/MDHoriZon/es/go/20260101-uno/uno/',
    )
    expect(articleHref(routes, entry, '/')).toBe('/es/go/20260101-uno/uno/')
  })
})

describe('document and cover URLs', () => {
  it('puts a document under content/, so its relative assets resolve against it', () => {
    const entry = article('ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md')

    expect(documentUrlOf(entry, '/MDHoriZon/')).toBe(
      '/MDHoriZon/content/ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md',
    )
  })

  it('resolves an article’s own cover relative to its document', () => {
    const entry = article(
      'ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md',
      '# T\n\n![](images/Portada.jpg)\n',
    )

    expect(coverUrl(entry, '/MDHoriZon/')).toBe(
      '/MDHoriZon/content/ES/AppImage/20260916-Que-es-una-AppImage/images/Portada.jpg',
    )
  })

  it('serves the fallback cover from the site root', () => {
    const entry = article('ES/Go/20260101-Uno/uno.md')

    expect(coverUrl(entry, '/MDHoriZon/')).toBe('/MDHoriZon/images/default-cover.webp')
    expect(coverUrl(entry, '/')).toBe('/images/default-cover.webp')
  })

  it('keeps a video still absolute, because the video service publishes it', () => {
    const entry = article(
      'ES/Go/20260101-Uno/uno.md',
      '# T\n\n[Video](https://youtu.be/G7ZqUvFMSes)\n',
    )

    expect(coverUrl(entry, '/MDHoriZon/')).toBe(
      'https://i.ytimg.com/vi/G7ZqUvFMSes/hqdefault.jpg',
    )
  })
})
