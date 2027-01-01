import { describe, expect, it } from 'vitest'
import { excerptAround, highlightText, snippetAround } from './highlight'

describe('search highlighting', () => {
  it('marks the matching runs and keeps the original characters and case', () => {
    const parts = highlightText('Cómo instalar Android Studio en Linux', 'android linux')
    expect(parts.map((p) => p.text).join('')).toBe('Cómo instalar Android Studio en Linux')
    expect(parts.filter((p) => p.match).map((p) => p.text)).toEqual(['Android', 'Linux'])
  })

  it('is accent- and case-insensitive', () => {
    expect(highlightText('Configuración de red', 'configuracion')[0]).toEqual({ text: 'Configuración', match: true })
  })

  it('is plain text when nothing matches or the query is empty', () => {
    expect(highlightText('Hola mundo', 'nada')).toEqual([{ text: 'Hola mundo', match: false }])
    expect(highlightText('Hola mundo', '')).toEqual([{ text: 'Hola mundo', match: false }])
  })

  it('takes a snippet around the match, not the opening of a long text', () => {
    const text = `${'x'.repeat(200)} install the package`
    expect(snippetAround(text, 'install', 20).startsWith('…')).toBe(true)
    expect(snippetAround('short install', 'install')).toBe('short install')
  })
})

describe('exact-word highlighting', () => {
  it('marks only the whole word for a quoted query, case-insensitively', () => {
    const matches = (query: string): string[] =>
      highlightText('jack y qjackctl y JACK', query)
        .filter((part) => part.match)
        .map((part) => part.text)

    expect(matches('"jack"')).toEqual(['jack', 'JACK'])
    expect(matches('"JACK"')).toEqual(['jack', 'JACK'])
    expect(matches('jack')).toEqual(['jack', 'jack', 'JACK'])
  })

  it('centers an excerpt on the exact word, not on a longer word that contains it', () => {
    const text = `${'qjackctl '.repeat(30)}${'relleno '.repeat(30)}jack ${'relleno '.repeat(30)}`
    const excerpt = excerptAround(text, '"jack"', 120)

    expect(excerpt).toContain('jack')
    expect(excerpt).not.toContain('qjackctl')
  })

  it('takes the snippet from the exact word, not from qjackctl', () => {
    const text = `${'qjackctl '.repeat(20)}${'relleno '.repeat(5)}jack fin`
    const snippet = snippetAround(text, '"jack"', 10)

    expect(snippet.startsWith('…')).toBe(true)
    expect(snippet).toContain('jack fin')
    expect(snippet).not.toContain('qjackctl')
  })
})

describe('result line excerpts', () => {
  it('returns short lines whole', () => {
    expect(excerptAround('hunspell en una línea corta', 'hunspell')).toBe(
      'hunspell en una línea corta',
    )
  })

  it('cuts a long line around the match with ellipses, without flooding the result', () => {
    const text = `${'relleno '.repeat(40)}hunspell${' relleno'.repeat(40)}`
    const excerpt = excerptAround(text, 'hunspell', 120)

    expect(excerpt).toContain('hunspell')
    expect(excerpt.startsWith('…')).toBe(true)
    expect(excerpt.endsWith('…')).toBe(true)
    expect(excerpt.length).toBeLessThanOrEqual(122)
  })

  it('keeps both searched words when they are close, and the match when it is at the start', () => {
    const both = `${'x '.repeat(50)}hunspell y diccionario${' y'.repeat(60)}`
    const excerpt = excerptAround(both, 'hunspell diccionario', 140)

    expect(excerpt).toContain('hunspell')
    expect(excerpt).toContain('diccionario')

    const atStart = `hunspell ${'texto '.repeat(60)}`
    const fromStart = excerptAround(atStart, 'hunspell', 100)

    expect(fromStart.startsWith('hunspell')).toBe(true)
    expect(fromStart.endsWith('…')).toBe(true)
  })

  it('falls back to a plain cut when the line has no match', () => {
    const text = 'a '.repeat(80)
    const excerpt = excerptAround(text, 'hunspell', 40)

    expect(excerpt.endsWith('…')).toBe(true)
    expect(excerpt.length).toBeLessThanOrEqual(41)
  })
})
