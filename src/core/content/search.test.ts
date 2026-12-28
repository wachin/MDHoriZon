import { describe, expect, it } from 'vitest'
import { readArticle } from './article'
import { articlesWithTag } from './search'

const make = (slug: string, tags: string[]) =>
  readArticle({
    path: `ES/Go/${slug}/${slug}.md`,
    text: `---\ntags:\n${tags.map((tag) => `  - ${tag}`).join('\n')}\n---\n# ${slug}\n\nTexto.\n`,
  })

describe('articlesWithTag', () => {
  const articles = [
    make('uno', ['linux', 'Python']),
    make('dos', ['Diseño Gráfico', 'Fuentes Tipográficas']),
    make('tres', ['linux']),
  ]

  it('finds the articles carrying the whole tag, ignoring case and accents', () => {
    expect(articlesWithTag(articles, 'LINUX').map((a) => a.id)).toEqual([
      'ES/Go/uno/uno',
      'ES/Go/tres/tres',
    ])
    expect(articlesWithTag(articles, 'diseno grafico').map((a) => a.id)).toEqual(
      ['ES/Go/dos/dos'],
    )
  })

  it('does not match a part of a tag and returns nothing for an unknown tag', () => {
    expect(articlesWithTag(articles, 'linux ')).toHaveLength(2)
    expect(articlesWithTag(articles, 'diseño')).toHaveLength(0)
    expect(articlesWithTag(articles, 'nada')).toHaveLength(0)
  })
})
