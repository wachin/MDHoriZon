import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { buildRoutes } from '../core/content/urls'
import { LanguageProvider } from '../i18n/provider'
import { HeaderSearch } from './HeaderSearch'

const articles = [
  readArticle({
    path: 'ES/Go/20260101-uno/uno.md',
    text: '---\ntags:\n  - linux\n---\n# Instalar Go\n\nTexto.\n',
  }),
  readArticle({
    path: 'ES/Gimp/20260102-dos/dos.md',
    text: '---\ntags:\n  - gimp\n---\n# GIMP sin fondo\n\nTexto.\n',
  }),
  readArticle({
    path: 'ES/Audio/20260103-jack/jack.md',
    text: '---\ntags:\n  - audio\n---\n# Jack audio\n\njack conecta el audio y qjackctl es su interfaz.\n',
  }),
  readArticle({
    path: 'ES/Audio/20260104-qjackctl/qjackctl.md',
    text: '---\ntags:\n  - audio\n---\n# Qjackctl interfaz\n\nqjackctl es la interfaz gráfica.\n',
  }),
]
const routes = buildRoutes(articles)
const base = '/MDHoriZon/'

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

const rowsOf = (link: HTMLElement): string[] =>
  [...link.querySelectorAll('.search-word-count')].map((node) =>
    (node.textContent ?? '').replace(/\s+/g, ' ').trim(),
  )

describe('the header search', () => {
  it('shows how to search when focused, without leaving the page', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    fireEvent.focus(screen.getByRole('searchbox'))

    expect(screen.getByText(/How to search/)).toBeDefined()
    expect(screen.getByText(/tag:linux/)).toBeDefined()
  })

  it('lists live matches as you type and marks the matched words', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'gimp' },
    })

    const link = screen.getByRole('link', { name: /GIMP sin fondo/ })
    expect(link.querySelector('mark')?.textContent).toBe('GIMP')
  })

  it('lists every searched word with its text occurrences and tag count', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    const input = screen.getByRole('searchbox')

    fireEvent.change(input, { target: { value: 'gimp' } })
    // GIMP is in the title (the text) and in the tag.
    expect(
      rowsOf(screen.getByRole('link', { name: /GIMP sin fondo/ })),
    ).toEqual(['gimp (1) tag (1)'])

    fireEvent.change(input, { target: { value: 'go' } })
    expect(rowsOf(screen.getByRole('link', { name: /Instalar Go/ }))).toEqual([
      'go (1) tag (0)',
    ])

    fireEvent.change(input, { target: { value: 'go texto' } })
    // go in the title + texto in the body, one row per word.
    expect(rowsOf(screen.getByRole('link', { name: /Instalar Go/ }))).toEqual([
      'go (1) tag (0)',
      'texto (1) tag (0)',
    ])
  })

  it('teaches exact words in the tutorial and filters by them, ignoring case', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    const input = screen.getByRole('searchbox')

    fireEvent.focus(input)
    expect(
      screen.getByText(
        /"jack" — only the exact word: jack, not qjackctl; "JACK" is the same as "jack"/,
      ),
    ).toBeDefined()

    // Plain word: substring, so both the Jack and the Qjackctl entries appear.
    fireEvent.change(input, { target: { value: 'jack' } })
    expect(screen.getByRole('link', { name: /^Jack audio/ })).toBeDefined()
    expect(
      screen.getByRole('link', { name: /^Qjackctl interfaz/ }),
    ).toBeDefined()

    // Quoted: only the whole word "jack"; qjackctl does not match.
    fireEvent.change(input, { target: { value: '"jack"' } })
    expect(screen.getByRole('link', { name: /^Jack audio/ })).toBeDefined()
    expect(
      screen.queryByRole('link', { name: /^Qjackctl interfaz/ }),
    ).toBeNull()

    // Same with capitals.
    fireEvent.change(input, { target: { value: '"JACK"' } })
    expect(screen.getByRole('link', { name: /^Jack audio/ })).toBeDefined()
    expect(
      screen.queryByRole('link', { name: /^Qjackctl interfaz/ }),
    ).toBeNull()
  })

  it('filters with the tag operator', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'tag:linux' },
    })

    expect(screen.getByText('Instalar Go')).toBeDefined()
    expect(screen.queryByText('GIMP sin fondo')).toBeNull()
  })

  it('opens the full search page on Enter, with the query in the address', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'go' } })
    fireEvent.submit(input.closest('form')!)

    expect(window.location.pathname).toBe('/MDHoriZon/en/search/')
    expect(window.location.search).toBe('?q=go')
  })

  it('closes on Escape', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    fireEvent.focus(screen.getByRole('searchbox'))
    expect(screen.getByText(/How to search/)).toBeDefined()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByText(/How to search/)).toBeNull()
  })

  it('names PFSLE in the placeholder and the label, in both languages', () => {
    const { unmount } = render(
      <HeaderSearch articles={articles} routes={routes} base={base} />,
    )
    const english = screen.getByRole('searchbox')

    expect(english.getAttribute('placeholder')).toBe('Search on PFSLE…')
    expect(english.getAttribute('aria-label')).toBe('Search on PFSLE')
    unmount()

    render(
      <LanguageProvider language="es">
        <HeaderSearch articles={articles} routes={routes} base={base} />
      </LanguageProvider>,
    )
    const spanish = screen.getByRole('searchbox')

    expect(spanish.getAttribute('placeholder')).toBe('Buscar en PFSLE…')
    expect(spanish.getAttribute('aria-label')).toBe('Buscar en PFSLE')

    fireEvent.focus(spanish)
    expect(
      screen.getByText(
        /"jack" — solo la palabra exacta: jack, no qjackctl; "JACK" es lo mismo que "jack"/,
      ),
    ).toBeDefined()
  })
})
