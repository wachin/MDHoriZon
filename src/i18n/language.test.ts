import { describe, expect, it } from 'vitest'
import {
  articlesInLanguage,
  languageHomePath,
  languageOfArticle,
  languageOfPath,
  languageSearchPath,
  otherLanguage,
} from './language'
import { formatDate } from './date'
import { TEXTS, text } from './texts'

describe('the language comes from the URL', () => {
  it('reads the first segment and treats everything else as Spanish', () => {
    expect(languageOfPath('/MDHoriZon/', '/MDHoriZon/')).toBe('es')
    expect(languageOfPath('/MDHoriZon/es/', '/MDHoriZon/')).toBe('es')
    expect(languageOfPath('/MDHoriZon/en/', '/MDHoriZon/')).toBe('en')
    expect(languageOfPath('/MDHoriZon/en/appimage/x/', '/MDHoriZon/')).toBe(
      'en',
    )
    expect(languageOfPath('/MDHoriZon/es/search/', '/MDHoriZon/')).toBe('es')
    expect(languageOfPath('/MDHoriZon/fr/x/', '/MDHoriZon/')).toBe('es')
  })

  it('builds the per-language home and search paths', () => {
    expect(languageHomePath('es', '/MDHoriZon/')).toBe('/MDHoriZon/es/')
    expect(languageHomePath('en', '/')).toBe('/en/')
    expect(languageSearchPath('en', '/MDHoriZon/')).toBe(
      '/MDHoriZon/en/search/',
    )
    expect(otherLanguage('es')).toBe('en')
  })

  it('separates articles by language and treats a missing language as Spanish', () => {
    const articles = [
      { language: 'es' },
      { language: 'en' },
      { language: undefined },
      { language: 'fr' },
    ]

    expect(articlesInLanguage(articles, 'en')).toHaveLength(1)
    expect(articlesInLanguage(articles, 'es')).toHaveLength(3)
    expect(languageOfArticle({ language: 'fr' })).toBe('es')
  })

  it('formats dates the way each language writes them', () => {
    expect(formatDate('2026-09-16', 'es')).toBe('16 de septiembre de 2026')
    expect(formatDate('2026-09-16', 'en')).toBe('September 16, 2026')
    expect(formatDate(undefined, 'es')).toBe('')
  })

  it('keeps both dictionaries with the same keys', () => {
    expect(Object.keys(TEXTS.es).sort()).toEqual(Object.keys(TEXTS.en).sort())
    expect(text('es', 'resultsMany', { count: 3, query: 'linux' })).toContain(
      '3',
    )
    expect(text('en', 'resultsOne', { count: 1, query: 'linux' })).toContain(
      'article',
    )
  })
})
