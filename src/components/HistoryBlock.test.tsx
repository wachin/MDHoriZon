import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { LanguageProvider } from '../i18n/provider'
import { HistoryBlock } from './HistoryBlock'

const history = readArticle({
  path: 'ES/Varios/20190801-h/Historia.md',
  text: '# Historia de esta página\n\nHola.\n\n<!-- leer-mas -->\n\nCuando supe.\n\n![](images/image_001.webp)\n',
})

describe('the history block', () => {
  it('shows the excerpt and hides the rest until the button is pressed', () => {
    const { container } = render(
      <HistoryBlock history={history} base="/MDHoriZon/" />,
    )

    expect(container.querySelector('h1')).toBeNull()
    expect(container.textContent).toContain('Hola.')
    expect(container.textContent).not.toContain('Cuando supe')

    // The button lives inside the excerpt's own paragraph, right after the text.
    const button = screen.getByRole('button', { name: /Read more/ })

    expect(
      container.querySelector('.history-block p button.history-more'),
    ).not.toBeNull()
    expect(button.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(button)

    expect(container.textContent).toContain('Cuando supe')
    expect(container.querySelector('img')?.getAttribute('src')).toBe(
      '/MDHoriZon/content/ES/Varios/20190801-h/images/image_001.webp',
    )
    // Once the rest is shown, the button is gone.
    expect(screen.queryByRole('button', { name: /Read more/ })).toBeNull()
  })

  it('loads the history body when only its metadata is present (client navigation)', async () => {
    const lazy = {
      ...readArticle({
        path: 'ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina.md',
        text: '# Historia de esta página\n\nHola.\n',
      }),
      body: '',
    }

    render(<HistoryBlock history={lazy} base="/MDHoriZon/" />)

    expect(await screen.findByText(/Ingeniero en Alimentos/)).toBeDefined()
  })

  it('names the button in the active language', () => {
    render(
      <LanguageProvider language="es">
        <HistoryBlock history={history} base="/MDHoriZon/" />
      </LanguageProvider>,
    )

    expect(screen.getByRole('button', { name: /Leer más/ })).toBeDefined()
  })
})
