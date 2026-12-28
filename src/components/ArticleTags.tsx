import type { Article } from '../core/content/article'
import { buildTagIndex } from '../core/content/manifest'
import { AppLink } from './AppLink'
import { useLanguage } from '../i18n/context'
import { tagSearchHref } from '../i18n/language'

/**
 * The tags of the article being read, in its header (Phase 28, where the Save button used to be).
 * Each chip opens that tag's list in the active language and shows how many articles carry it.
 */
export function ArticleTags({
  tags,
  articles,
  base,
}: {
  tags: readonly string[]
  articles: readonly Article[]
  base: string
}) {
  const language = useLanguage()

  if (tags.length === 0) return null

  const counts = new Map(
    buildTagIndex([...articles]).map((entry) => [
      entry.tag.toLowerCase(),
      entry.articles.length,
    ]),
  )

  return (
    <p className="index-count tag-cloud article-tags-line">
      {tags.map((tag) => (
        <AppLink
          key={tag}
          className="tag-chip"
          href={tagSearchHref(language, base, tag)}
        >
          {tag}{' '}
          <span className="index-group-count">
            ({counts.get(tag.toLowerCase()) ?? 0})
          </span>
        </AppLink>
      ))}
    </p>
  )
}
