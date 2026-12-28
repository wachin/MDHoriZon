import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { LanguageProvider } from '../i18n/provider'
import { TagCloud } from './TagCloud'

const make = (n: number, tag: string) =>
  readArticle({
    path: `ES/Go/p${n}/file-${n}.md`,
    text: `---\ntags:\n  - ${tag}\n---\n# T${n}\n\nTexto.\n`,
  })

describe('the tag cloud', () => {
  it('shows every tag of the articles given, with its count and a link to the search', () => {
    const articles = [make(0, 'linux'), make(1, 'linux'), make(2, 'gimp')]
    const { container } = render(
      <TagCloud articles={articles} base="/MDHoriZon/" />,
    )
    const chips = [...container.querySelectorAll('.tag-chip')]

    expect(container.querySelector('.index-sidebar-title')?.textContent).toBe(
      'Tags',
    )
    expect(chips.map((chip) => chip.getAttribute('href'))).toEqual([
      '/MDHoriZon/en/search/?tag=linux',
      '/MDHoriZon/en/search/?tag=gimp',
    ])
    expect(chips[0].textContent).toContain('(2)')
  })

  it('uses the active language', () => {
    const { container } = render(
      <LanguageProvider language="es">
        <TagCloud articles={[make(0, 'linux')]} base="/MDHoriZon/" />
      </LanguageProvider>,
    )

    expect(container.querySelector('.index-sidebar-title')?.textContent).toBe(
      'Etiquetas',
    )
    expect(container.querySelector('.tag-chip')?.getAttribute('href')).toBe(
      '/MDHoriZon/es/search/?tag=linux',
    )
  })

  it('shows forty-five tags and reveals the rest with “See more…”', () => {
    const articles = Array.from({ length: 50 }, (_, index) =>
      make(index, `tag-${index}`),
    )
    render(<TagCloud articles={articles} base="/MDHoriZon/" />)

    expect(document.querySelectorAll('.tag-chip')).toHaveLength(45)

    fireEvent.click(screen.getByRole('button', { name: /See more/ }))

    expect(document.querySelectorAll('.tag-chip')).toHaveLength(50)
  })
})
