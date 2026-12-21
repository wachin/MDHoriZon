import type { Article } from '../core/content/article'
import { coverFor } from '../core/content/defaults'

export type RelatedCard = {
  title: string
  /** Where a reader lands. The content model has no opinion about URLs, so the caller builds this. */
  href: string
  /** Resolved image URL — the caller knows the base path, the component does not. */
  thumbnail: string
  /** A small line under the title, such as the programme and the date. */
  meta?: string
}

/**
 * Turns articles into cards.
 *
 * Two things belong to the caller rather than to this module: the base the thumbnails resolve against
 * (a Pages build has a `/MDHoriZon/` prefix, a WebView does not) and the URL of an article. Everything
 * else — the title, the fallback cover, the meta line — is settled here so two callers cannot disagree
 * about it.
 */
export function relatedCards(
  articles: readonly Article[],
  options: {
    hrefFor: (article: Article) => string
    /**
     * The full URL of an article's thumbnail. Passing the article rather than its `src` is deliberate:
     * an image of the article's own is written relative to its document and resolves against that,
     * while the fallback cover lives in `public/` — two different bases the caller owns.
     */
    thumbnailFor?: (article: Article) => string
  },
): RelatedCard[] {
  const thumbnail =
    options.thumbnailFor ?? ((article: Article) => coverFor(article).src)

  return articles.map((article) => ({
    title: article.title,
    href: options.hrefFor(article),
    thumbnail: thumbnail(article),
    ...(metaOf(article) === undefined ? {} : { meta: metaOf(article) }),
  }))
}

function metaOf(article: Article): string | undefined {
  // `date` is the `YYYY-MM-DD` the folders spell (or frontmatter wrote), so it needs no formatting.
  const parts = [article.program, article.date].filter(
    (part): part is string => part !== undefined && part !== '',
  )

  return parts.length === 0 ? undefined : parts.join(' · ')
}
