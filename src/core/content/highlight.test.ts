import { describe, expect, it } from 'vitest'
import { highlightText, snippetAround } from './highlight'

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
