import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { readArticle } from '../core/content/article'
import { RelatedArticles } from './RelatedArticles'
import { relatedCards } from './relatedCards'
import type { RelatedCard } from './relatedCards'

const card = (overrides: Partial<RelatedCard> = {}): RelatedCard => ({
  title: 'Cómo instalar Android Studio',
  href: '/es/android-studio/2026-04-14/instalar/',
  thumbnail: '/images/portada.jpg',
  meta: 'Android-Studio · 2026-04-14',
  ...overrides,
})

describe('the related-articles section', () => {
  it('renders nothing when there is nothing to show', () => {
    // An article with no neighbour must end with its own content, not with a heading over an empty row.
    const { container } = render(<RelatedArticles cards={[]} />)

    expect(container.innerHTML).toBe('')
  })

  it('renders one card when only one article is related', () => {
    render(<RelatedArticles cards={[card()]} />)

    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByRole('link')).toBeDefined()
  })

  it('renders a heading for the section, at the second level', () => {
    render(
      <RelatedArticles cards={[card()]} heading="También te puede interesar" />,
    )

    const heading = screen.getByRole('heading', { level: 2 })

    expect(heading.textContent).toBe('También te puede interesar')
    // The section is named by its heading, so a screen reader announces "…, region".
    expect(
      screen.getByRole('region', { name: 'También te puede interesar' }),
    ).toBeDefined()
  })

  it('defaults the heading, so a caller that does not care still gets one', () => {
    render(<RelatedArticles cards={[card()]} />)

    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(
      'Related articles',
    )
  })

  it('links each card to its article and keeps the title as the link’s name', () => {
    render(
      <RelatedArticles
        cards={[card(), card({ title: 'GIMP sin fondo', href: '/es/gimp/x/' })]}
      />,
    )

    const links = screen.getAllByRole('link') as HTMLAnchorElement[]

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/es/android-studio/2026-04-14/instalar/',
      '/es/gimp/x/',
    ])
    expect(links[0].textContent).toContain('Cómo instalar Android Studio')
  })

  it('treats the thumbnail as decoration, because the link already has the title', () => {
    const { container } = render(<RelatedArticles cards={[card()]} />)
    const image = container.querySelector('img')

    expect(image?.getAttribute('alt')).toBe('')
    // Lazy: the row is below the article and must not delay what the reader came for.
    expect(image?.getAttribute('loading')).toBe('lazy')
  })

  it('shows the meta line when it says something, and nothing when it does not', () => {
    const { container: withMeta } = render(<RelatedArticles cards={[card()]} />)
    const { container: withoutMeta } = render(
      <RelatedArticles cards={[card({ meta: undefined })]} />,
    )

    expect(withMeta.textContent).toContain('Android-Studio · 2026-04-14')
    expect(withoutMeta.querySelector('.related-meta')).toBeNull()
  })

  it('keeps the order it was given', () => {
    render(
      <RelatedArticles
        cards={[
          card({ title: 'Primero', href: '/1/' }),
          card({ title: 'Segundo', href: '/2/' }),
          card({ title: 'Tercero', href: '/3/' }),
        ]}
      />,
    )

    const titles = screen
      .getAllByRole('listitem')
      .map((item) => within(item).getByRole('link').textContent)

    expect(titles[0]).toContain('Primero')
    expect(titles[2]).toContain('Tercero')
  })
})

describe('cards from articles', () => {
  const article = readArticle({
    path: 'ES/Android-Studio/20260414.2-Instalar-Android-Studio/instalar.md',
    text: '# Cómo instalar Android Studio\n\n![](images/Portada.jpg)\n\nTexto.\n',
  })

  it('takes the title, the cover and a meta line from the article', () => {
    const [built] = relatedCards([article], { hrefFor: () => '/algo/' })

    expect(built.title).toBe('Cómo instalar Android Studio')
    expect(built.thumbnail).toBe('images/Portada.jpg')
    expect(built.meta).toBe('Android-Studio · 2026-04-14')
  })

  it('uses the default cover for an article with no image of its own', () => {
    const plain = readArticle({
      path: 'ES/Go/20260101-uno/uno.md',
      text: '# Uno\n\nTexto.\n',
    })
    const [built] = relatedCards([plain], { hrefFor: () => '/' })

    expect(built.thumbnail).toBe('images/default-cover.webp')
  })

  it('lets the caller resolve the thumbnail, because two bases are involved', () => {
    const [built] = relatedCards([article], {
      hrefFor: () => '/algo/',
      thumbnailFor: (other) =>
        `/MDHoriZon/content/${other.section}/images/Portada.jpg`,
    })

    expect(built.thumbnail).toBe(
      '/MDHoriZon/content/ES/Android-Studio/20260414.2-Instalar-Android-Studio/images/Portada.jpg',
    )
  })

  it('leaves the URL to the caller, since the model has no opinion about it', () => {
    const [built] = relatedCards([article], { hrefFor: (a) => `/x/${a.id}/` })

    expect(built.href).toBe(`/x/${article.id}/`)
  })
})
