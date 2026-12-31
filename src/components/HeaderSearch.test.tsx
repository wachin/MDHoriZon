import { fireEvent, render, screen, within } from '@testing-library/react'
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
]
const routes = buildRoutes(articles)
const base = '/MDHoriZon/'

afterEach(() => {
  window.history.replaceState(null, '', '/')
})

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

  it('shows how many times the searched words appear in each result', () => {
    render(<HeaderSearch articles={articles} routes={routes} base={base} />)
    const input = screen.getByRole('searchbox')

    fireEvent.change(input, { target: { value: 'gimp' } })
    // GIMP is in the title and in the tag; the body does not contain it.
    expect(
      within(screen.getByRole('link', { name: /GIMP sin fondo/ })).getByText(
        '2 times',
      ),
    ).toBeDefined()

    fireEvent.change(input, { target: { value: 'go' } })
    expect(
      within(screen.getByRole('link', { name: /Instalar Go/ })).getByText(
        '1 time',
      ),
    ).toBeDefined()

    fireEvent.change(input, { target: { value: 'go texto' } })
    // go in the title + texto in the body.
    expect(
      within(screen.getByRole('link', { name: /Instalar Go/ })).getByText(
        '2 times',
      ),
    ).toBeDefined()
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
  })
})
