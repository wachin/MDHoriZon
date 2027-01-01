import { fireEvent, render, screen, within } from '@testing-library/react'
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

const lineArticles = [
  readArticle({
    path: 'ES/Largo/20260105-largo/largo.md',
    text: '---\ntags:\n  - hunspell\n  - diccionario\ndescription: Resumen con hunspell\n---\n\n# Entrada con líneas\n\nhunspell y diccionario en la primera línea\nhunspell en la segunda\nhunspell en la tercera\nhunspell en la cuarta\ndiccionario en la quinta\n',
  }),
  readArticle({
    path: 'ES/Solo/20260106-solo/solo.md',
    text: '---\ntags:\n  - hunspell\ndescription: Resumen sin la palabra clave.\n---\n\n# Solo en la etiqueta\n\nTexto sin nada más.\n',
  }),
]
const lineRoutes = buildRoutes(lineArticles)

const linesOf = (link: HTMLElement): string[] =>
  [...link.querySelectorAll('.search-result-line')].map((node) =>
    (node.textContent ?? '').replace(/\s+/g, ' ').trim(),
  )

describe('the matched line previews', () => {
  it('previews four lines, covers every word, and expands the rest with Mostrar más', () => {
    open('?q=hunspell+diccionario')
    render(
      <LanguageProvider language="es">
        <SearchView articles={lineArticles} routes={lineRoutes} base="/" />
      </LanguageProvider>,
    )

    const link = screen.getByRole('link', { name: /Entrada con líneas/ })
    expect(rowsOf(link)).toEqual([
      'hunspell (5) tag (1)',
      'diccionario (2) tag (1)',
    ])
    expect(linesOf(link)).toEqual([
      'Resumen con hunspell',
      'hunspell y diccionario en la primera línea',
      'hunspell en la segunda',
      'hunspell en la tercera',
    ])
    // The shared line marks every searched word it contains, once.
    const shared = link.querySelectorAll('.search-result-line')[1]
    expect(
      [...shared.querySelectorAll('mark')].map((m) => m.textContent),
    ).toEqual(['hunspell', 'diccionario'])
    // The button is outside the link (expanding does not navigate) and announces its state.
    const more = screen.getByRole('button', { name: 'Mostrar más (2)' })
    expect(more.closest('a')).toBeNull()
    expect(more.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(more)

    const path = window.location.pathname
    expect(more.getAttribute('aria-expanded')).toBe('true')
    expect(more.textContent).toBe('Mostrar menos')
    expect(linesOf(link)).toHaveLength(6)
    expect(linesOf(link)).toContain('diccionario en la quinta')
    expect(window.location.pathname).toBe(path)

    fireEvent.click(more)
    expect(more.textContent).toBe('Mostrar más (2)')
    expect(linesOf(link)).toHaveLength(4)
  })

  it('shows the description as context when the words only match the tags, with no button', () => {
    open('?q=hunspell')
    render(
      <LanguageProvider language="es">
        <SearchView articles={lineArticles} routes={lineRoutes} base="/" />
      </LanguageProvider>,
    )

    const link = screen.getByRole('link', { name: /Solo en la etiqueta/ })
    expect(rowsOf(link)).toEqual(['hunspell (0) tag (1)'])
    expect(linesOf(link)).toEqual([])
    expect(link.textContent).toContain('Resumen sin la palabra clave.')
    // The other result on this page does have hidden lines; this one must not get a button.
    const item = link.closest('li') as HTMLElement
    expect(
      within(item).queryByRole('button', { name: /Mostrar más/ }),
    ).toBeNull()
  })

  it('needs no button when all the lines fit in four', () => {
    open('?q=hunspell')
    render(
      <LanguageProvider language="es">
        <SearchView articles={articles} routes={routes} base="/" />
      </LanguageProvider>,
    )

    const first = screen.getByRole('link', { name: /Hunspell en Linux/ })
    expect(linesOf(first)).toEqual([
      'Guía de Hunspell',
      'Hunspell ... hunspell ... HUNSPELL.',
    ])
    expect(screen.queryByRole('button', { name: /Mostrar más/ })).toBeNull()
  })
})

const quoteArticles = [
  readArticle({
    path: 'ES/Jack/20260107-jack/jack.md',
    text: '---\ntags:\n  - jack\n---\n\n# Jack audio\n\njack conecta el audio con qjackctl y JACK.\n',
  }),
  readArticle({
    path: 'ES/Qjackctl/20260108-qjackctl/qjackctl.md',
    text: '---\ntags:\n  - audio\n---\n\n# Qjackctl\n\nqjackctl es la interfaz gráfica.\n',
  }),
]
const quoteRoutes = buildRoutes(quoteArticles)

describe('exact words in double quotes', () => {
  it('filters out the words that only contain the searched word', () => {
    open('?q=jack')
    const { unmount } = render(
      <LanguageProvider language="es">
        <SearchView articles={quoteArticles} routes={quoteRoutes} base="/" />
      </LanguageProvider>,
    )

    // Plain: substring, so qjackctl's entry appears too.
    expect(screen.getByRole('link', { name: /^Jack audio/ })).toBeDefined()
    expect(screen.getByRole('link', { name: /^Qjackctl/ })).toBeDefined()
    unmount()

    open('?q=%22jack%22')
    render(
      <LanguageProvider language="es">
        <SearchView articles={quoteArticles} routes={quoteRoutes} base="/" />
      </LanguageProvider>,
    )

    const jack = screen.getByRole('link', { name: /^Jack audio/ })
    expect(screen.queryByRole('link', { name: /^Qjackctl/ })).toBeNull()
    // Whole words only: jack + JACK in the body, plus Jack in the title; one tag has it.
    expect(rowsOf(jack)).toEqual(['jack (3) tag (1)'])
    expect(linesOf(jack)).toEqual([
      'jack conecta el audio con qjackctl y JACK.',
    ])
    expect(
      [...jack.querySelectorAll('.search-result-line mark')].map(
        (mark) => mark.textContent,
      ),
    ).toEqual(['jack', 'JACK'])
  })

  it('treats "JACK" as the same word as "jack"', () => {
    open('?q=%22JACK%22')
    render(
      <LanguageProvider language="es">
        <SearchView articles={quoteArticles} routes={quoteRoutes} base="/" />
      </LanguageProvider>,
    )

    const jack = screen.getByRole('link', { name: /^Jack audio/ })
    expect(screen.queryByRole('link', { name: /^Qjackctl/ })).toBeNull()
    expect(rowsOf(jack)).toEqual(['JACK (3) tag (1)'])
    expect(linesOf(jack)).toEqual([
      'jack conecta el audio con qjackctl y JACK.',
    ])
  })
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
