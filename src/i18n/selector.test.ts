import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { buildRoutes, languageSwitchHref } from '../core/content/urls'

const es = readArticle({
  path: 'ES/Go/20260101-uno/uno.md',
  text: '# Uno\n\nTexto.\n',
})
const en = readArticle({
  path: 'EN/Go/20260101-one/one.md',
  text: '# One\n\nText.\n',
})
const routes = buildRoutes([es, en])
const base = '/MDHoriZon/'

describe('the language selector target', () => {
  it('goes to the translation when the article declares one', () => {
    expect(
      languageSwitchHref(
        { kind: 'article', article: es },
        'es',
        en,
        routes,
        base,
      ),
    ).toBe('/MDHoriZon/en/go/20260101-one/one/')
  })

  it('goes to the other home when the article has no translation', () => {
    expect(
      languageSwitchHref(
        { kind: 'article', article: es },
        'es',
        undefined,
        routes,
        base,
      ),
    ).toBe('/MDHoriZon/en/')
  })

  it('goes to the other home from an index or search page', () => {
    expect(
      languageSwitchHref(
        { kind: 'index', language: 'es', root: true },
        'es',
        undefined,
        routes,
        base,
      ),
    ).toBe('/MDHoriZon/en/')
    expect(
      languageSwitchHref(
        { kind: 'search', language: 'en' },
        'en',
        undefined,
        routes,
        base,
      ),
    ).toBe('/MDHoriZon/es/')
  })
})
