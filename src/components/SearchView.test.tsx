import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { buildRoutes } from '../core/content/urls'
import { LanguageProvider } from '../i18n/provider'
import { SearchView } from './SearchView'

const articles = [
  readArticle({
    path: 'ES/Hunspell/20260101-hunspell/hunspell.md',
    text: '---\ntags:\n  - hunspell\n  - linux\ndescription: Guía de Hunspell\n---\n\n# Hunspell en Linux\n\nHunspell ... hunspell ... HUNSPELL.\n',
  }),
  readArticle({
    path: 'ES/Otra/20260102-otra/otra.md',
    text: '---\ntags:\n  - varios\n---\n\n# Otra entrada\n\nAquí hunspell una sola vez.\n',
  }),
  readArticle({
    path: 'ES/Multi/20260103-multi/multi.md',
    text: '---\ntags:\n  - varios\n---\n\n# Entrada tres\n\nlinux debian linux Debian linux.\n',
  }),
  readArticle({
    path: 'ES/Tags/20260104-tags/tags.md',
    text: '---\ntags:\n  - hunspell\n  - diccionario\n---\n\n# Solo en la etiqueta\n\nTexto sin las palabras clave.\n',
  }),
]
const routes = buildRoutes(articles)

const rowsOf = (link: HTMLElement): string[] =>
  [...link.querySelectorAll('.search-word-count')].map((node) =>
    (node.textContent ?? '').replace(/\s+/g, ' ').trim(),
  )

function open(search: string): void {
  window.history.replaceState(null, '', `/es/search/${search}`)
}

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

describe('the search results page', () => {
  it('breaks the counts down per word, with text occurrences and tag count', () => {
    open('?q=hunspell')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    // Title (once) + description + three in the body = 5 in the text; one tag contains it.
    const first = screen.getByRole('link', { name: /Hunspell en Linux/ })
    expect(rowsOf(first)).toEqual(['hunspell (5) tag (1)'])
    // Only once in the body and in no tag: zeros are shown.
    const second = screen.getByRole('link', { name: /Otra entrada/ })
    expect(rowsOf(second)).toEqual(['hunspell (1) tag (0)'])
  })

  it('shows every searched word, even when it only matches a tag, and adds no totals', () => {
    open('?q=hunspell+diccionario')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    const onlyTag = screen.getByRole('link', {
      name: /Solo en la etiqueta/,
    })
    expect(rowsOf(onlyTag)).toEqual([
      'hunspell (0) tag (1)',
      'diccionario (0) tag (1)',
    ])
    // No "N veces" total badge remains.
    expect(screen.queryByText(/\d+ veces?/)).toBeNull()
  })

  it('keeps the typed words and their order', () => {
    open('?q=DICCIONARIO+Hunspell')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    expect(
      rowsOf(screen.getByRole('link', { name: /Solo en la etiqueta/ })),
    ).toEqual(['DICCIONARIO (0) tag (1)', 'Hunspell (0) tag (1)'])
  })

  it('gives each word its own line for a two-word search', () => {
    open('?q=linux+debian')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    const result = screen.getByRole('link', { name: /Entrada tres/ })
    expect(rowsOf(result)).toEqual(['linux (3) tag (0)', 'debian (2) tag (0)'])
  })

  it('shows the same breakdown on the English site', () => {
    open('?q=hunspell')
    render(<SearchView articles={articles} routes={routes} base="/" />)

    expect(
      rowsOf(screen.getByRole('link', { name: /Hunspell en Linux/ })),
    ).toEqual(['hunspell (5) tag (1)'])
    expect(rowsOf(screen.getByRole('link', { name: /Otra entrada/ }))).toEqual([
      'hunspell (1) tag (0)',
    ])
  })

  it('does not show the breakdown on a tag list: there are no searched words', () => {
    open('?tag=linux')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    const result = screen.getByRole('link', { name: /Hunspell en Linux/ })
    expect(result).toBeDefined()
    expect(rowsOf(result)).toEqual([])
  })
})
