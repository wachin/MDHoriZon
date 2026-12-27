import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { LanguageProvider } from '../i18n/provider'
import { ArticleTags } from './ArticleTags'

const target = readArticle({
  path: 'ES/Go/20260101-uno/uno.md',
  text: '---\ntags:\n  - linux\n  - golang\n---\n# Uno\n\nTexto.\n',
})
const other = readArticle({
  path: 'ES/Go/20260102-dos/dos.md',
  text: '---\ntags:\n  - linux\n---\n# Dos\n\nTexto.\n',
})

describe('the article tags', () => {
  it('lists the article’s tags with the count of articles carrying each', () => {
    const { container } = render(
      <ArticleTags
        article={target}
        articles={[target, other]}
        base="/MDHoriZon/"
      />,
    )

    const links = [...container.querySelectorAll('.tag-chip')]

    expect(container.querySelector('.tag-sidebar-title')?.textContent).toBe(
      'Tags',
    )
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/MDHoriZon/en/search/?q=linux',
      '/MDHoriZon/en/search/?q=golang',
    ])
    expect(links[0].textContent).toContain('2')
    expect(links[1].textContent).toContain('1')
  })

  it('links in the active language', () => {
    const { container } = render(
      <LanguageProvider language="es">
        <ArticleTags
          article={target}
          articles={[target, other]}
          base="/MDHoriZon/"
        />
      </LanguageProvider>,
    )

    expect(
      [...container.querySelectorAll('.tag-chip')].every((link) =>
        (link.getAttribute('href') ?? '').startsWith('/MDHoriZon/es/search/'),
      ),
    ).toBe(true)
    expect(container.querySelector('.tag-sidebar-title')?.textContent).toBe(
      'Etiquetas',
    )
  })

  it('renders nothing when the article has no tags', () => {
    const untagged = readArticle({
      path: 'ES/Go/20260103-tres/tres.md',
      text: '# Tres\n\nTexto.\n',
    })
    const { container } = render(
      <ArticleTags
        article={untagged}
        articles={[untagged]}
        base="/MDHoriZon/"
      />,
    )

    expect(container.innerHTML).toBe('')
  })
})
