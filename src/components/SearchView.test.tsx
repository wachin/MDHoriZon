import { render, screen, within } from '@testing-library/react'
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
]
const routes = buildRoutes(articles)

function open(search: string): void {
  window.history.replaceState(null, '', `/es/search/${search}`)
}

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

describe('the search results page', () => {
  it('shows how many times the searched word appears in each result', () => {
    open('?q=hunspell')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    // Title (once) + tag + description + three in the body.
    const first = screen.getByRole('link', { name: /Hunspell en Linux/ })
    expect(within(first).getByText('6 veces')).toBeDefined()
    // Only once in the body: singular.
    const second = screen.getByRole('link', { name: /Otra entrada/ })
    expect(within(second).getByText('1 vez')).toBeDefined()
  })

  it('adds up the occurrences of every searched word', () => {
    open('?q=linux+debian')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    const result = screen.getByRole('link', { name: /Entrada tres/ })
    // linux ×3 + debian ×2.
    expect(within(result).getByText('5 veces')).toBeDefined()
    expect(screen.getAllByRole('link', { name: /veces/ })).toHaveLength(1)
  })

  it('speaks English on the English site', () => {
    open('?q=hunspell')
    render(<SearchView articles={articles} routes={routes} base="/" />)

    expect(
      within(screen.getByRole('link', { name: /Hunspell en Linux/ })).getByText(
        '6 times',
      ),
    ).toBeDefined()
    expect(
      within(screen.getByRole('link', { name: /Otra entrada/ })).getByText(
        '1 time',
      ),
    ).toBeDefined()
  })

  it('does not show a count on a tag list: there are no searched words', () => {
    open('?tag=linux')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('link', { name: /Hunspell en Linux/ }),
    ).toBeDefined()
    expect(screen.queryByText(/\d+ vez/)).toBeNull()
  })
})
