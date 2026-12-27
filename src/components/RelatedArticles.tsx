import { useId } from 'react'
import { useText } from '../i18n/context'
import type { RelatedCard } from './relatedCards'

export type RelatedArticlesProps = {
  cards: ReadonlyArray<RelatedCard>
  /**
   * The heading is the caller's, because the section is used for two different things: articles that
   * are related, and — when nothing is related — the latest ones. Calling the second "Related" would
   * be a small lie at the bottom of every page.
   */
  heading?: string
}

/**
 * What to read next, at the end of an article.
 *
 * Nothing is invented to fill the row: with no cards the section renders nothing at all, so an article
 * with no neighbour ends with its own content rather than with an empty heading.
 *
 * The thumbnail is decoration: the card's link carries the title, and a screen reader should hear the
 * title once, not an image description and then the title again.
 *
 * [ADR 0011](../docs/architecture/0011-publishing-for-search.md) leaves URLs to the publishing layer,
 * which is why `href` arrives on the card instead of being derived here from an article id.
 */
export function RelatedArticles({ cards, heading }: RelatedArticlesProps) {
  const t = useText()
  const id = useId()

  if (cards.length === 0) return null

  return (
    <section className="related" aria-labelledby={id}>
      <h2 className="related-heading" id={id}>
        {heading ?? t('relatedArticles')}
      </h2>
      <ul className="related-list">
        {cards.map((card) => (
          <li className="related-item" key={card.href}>
            <a className="related-link" href={card.href}>
              <img
                className="related-thumbnail"
                src={card.thumbnail}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="related-title">{card.title}</span>
              {card.meta !== undefined && (
                <span className="related-meta">{card.meta}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
