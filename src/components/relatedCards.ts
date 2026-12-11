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
    resolveThumbnail?: (src: string) => string
  },
): RelatedCard[] {
  const resolve = options.resolveThumbnail ?? ((src: string) => src)

  return articles.map((article) => ({
    title: article.title,
    href: options.hrefFor(article),
    thumbnail: resolve(coverFor(article).src),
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
