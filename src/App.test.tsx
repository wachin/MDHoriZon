import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { resetReadingState } from './core/navigation/reading-state'

/**
 * Mermaid is mocked here for the same reason as in the golden document test: `mermaid.render` needs
 * layout measurements jsdom does not have, and a real diagram would exercise the failure path.
 */
vi.mock('./core/mermaid/loader', () => ({
  renderMermaid: () => new Promise(() => undefined),
  parseMermaid: () => Promise.resolve(),
}))

const APPIMAGE = '/es/appimage/20260916-que-es-una-appimage/appimage/'

/** Opens a path in the browser history and tells the application, as a real navigation would. */
const go = (pathname: string): void => {
  act(() => {
    window.history.pushState(null, '', pathname)
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
}

beforeEach(() => {
  window.history.replaceState(null, '', '/')
  localStorage.clear()
  resetReadingState()
})

afterEach(() => {
  window.history.replaceState(null, '', '/')
  document.title = ''
  document.head.querySelector('meta[name="description"]')?.remove()
})

describe('App', { timeout: 30_000 }, () => {
  it('shows the content index newest first, fifty per page', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Artículos' }),
    ).toBeDefined()
    expect(screen.getByText(/más recientes primero/)).toBeDefined()
    expect(document.querySelectorAll('.index-card')).toHaveLength(50)
    expect(screen.getAllByRole('link').length).toBeGreaterThan(50)
  })

  it('links each index card to that article’s URL', () => {
    render(<App />)
    fireEvent.click(document.querySelector('.index-more')!)

    const link = screen
      .getAllByRole('link')
      .find((element) => element.getAttribute('href') === APPIMAGE)

    expect(link).toBeDefined()
  })

  it('renders an article when its path is opened directly', () => {
    window.history.replaceState(null, '', APPIMAGE)
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Qué es una AppImage/ }),
    ).toBeDefined()
    // The tab title names the article, and the description becomes the meta description.
    expect(document.title).toBe('Qué es una AppImage y cómo usarla — MDHoriZon')
    expect(
      document.head
        .querySelector('meta[name="description"]')
        ?.getAttribute('content'),
    ).toMatch(/AppImage/)

    // The upload description is for indexing (the meta tag), not repeated at the top of the article.
    expect(document.querySelector('.article-description')).toBeNull()
    // The shell is Spanish at /; this article is Spanish too.
    expect(document.documentElement.lang).toBe('es')
  })

  it('navigates from the index to an article without reloading the page', () => {
    render(<App />)
    fireEvent.click(document.querySelector('.index-more')!)

    fireEvent.click(
      screen.getByRole('link', { name: /Qué es una AppImage y cómo usarla/ }),
    )

    expect(window.location.pathname).toBe(APPIMAGE)
    expect(
      screen.getByRole('heading', { level: 1, name: /Qué es una AppImage/ }),
    ).toBeDefined()
    expect(
      screen.queryByRole('heading', { level: 1, name: 'Artículos' }),
    ).toBeNull()
  })

  it('shows the article’s heading outline beside it', async () => {
    window.history.replaceState(null, '', APPIMAGE)
    render(<App />)

    const nav = await screen.findByRole('navigation', { name: 'Encabezados' })

    expect(nav.querySelectorAll('a').length).toBeGreaterThan(2)
  })

  it('offers the theme toggle in the header', () => {
    render(<App />)

    expect(
      screen.getByRole('button', { name: /cambiar a tema (?:oscuro|claro)/i }),
    ).toBeDefined()
  })

  it('answers an unknown path with a not-found page that links back to the index', () => {
    window.history.replaceState(null, '', '/es/does-not-exist/')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeDefined()

    fireEvent.click(screen.getByRole('link', { name: 'Volver al índice' }))

    expect(window.location.pathname).toBe('/es/')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Artículos' }),
    ).toBeDefined()
  })

  it('follows the back button, which is what the popstate listener is for', () => {
    window.history.replaceState(null, '', APPIMAGE)
    render(<App />)

    go('/')

    expect(
      screen.getByRole('heading', { level: 1, name: 'Artículos' }),
    ).toBeDefined()
  })

  it('offers a skip link and keeps the site header outside the main landmark', () => {
    render(<App />)

    const skip = screen.getByRole('link', { name: 'Saltar al contenido' })
    expect(skip.getAttribute('href')).toBe('#main-content')

    const main = screen.getByRole('main')
    expect(main.id).toBe('main-content')
    const header = document.querySelector('header.page-header')!
    expect(main.contains(header)).toBe(false)
  })

  it('shows the first-visit privacy notice on the site, but not on the privacy page', () => {
    render(<App />)

    expect(
      screen.getByRole('region', {
        name: 'Aviso de cookies y almacenamiento local',
      }),
    ).toBeDefined()

    go('/es/privacy/')

    expect(
      screen.getByRole('heading', { level: 1, name: /Privacidad y cookies/ }),
    ).toBeDefined()
    expect(
      screen.queryByRole('region', {
        name: 'Aviso de cookies y almacenamiento local',
      }),
    ).toBeNull()
  })

  it('shows the notice in English on the English site and remembers the dismissal', () => {
    window.history.replaceState(null, '', '/en/')
    render(<App />)

    expect(
      screen.getByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeDefined()
    expect(
      screen
        .getByRole('link', { name: 'More information' })
        .getAttribute('href'),
    ).toBe('/en/privacy/')

    fireEvent.click(screen.getByRole('button', { name: 'Got it' }))

    expect(
      screen.queryByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeNull()
    expect(window.localStorage.getItem('mdhorizon:notice-accepted')).toBe('1')

    // A later visit in the same browser does not show it again.
    cleanup()
    render(<App />)
    expect(
      screen.queryByRole('region', {
        name: 'Cookie and local storage notice',
      }),
    ).toBeNull()
  })
})
