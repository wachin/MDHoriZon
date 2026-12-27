import type { Article } from '../core/content/article'
import { buildTagIndex } from '../core/content/manifest'
import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languageSearchPath } from '../i18n/language'

/**
 * The tags of the article being read, as chips that open that tag's search in the active language,
 * with the number of articles that carry the tag.
 *
 * The markup is placed twice by the article view — in the right-hand panel on wide screens and under
 * the article otherwise — because each place is a different part of the layout; only one of the two
 * is displayed at a time by CSS, so a screen reader hears the tags once.
 */
export function ArticleTags({
  article,
  articles,
  base,
}: {
  article: Article
  articles: readonly Article[]
  base: string
}) {
  const language = useLanguage()
  const t = useText()

  if (article.tags.length === 0) return null

  const counts = new Map(
    buildTagIndex([...articles]).map((entry) => [
      entry.tag.toLowerCase(),
      entry.articles.length,
    ]),
  )

  return (
    <>
      <h2 className="tag-sidebar-title">{t('tagsTitle')}</h2>
      <p className="index-count tag-cloud">
        {article.tags.map((tag) => (
          <AppLink
            key={tag}
            className="tag-chip"
            href={`${languageSearchPath(language, base)}?q=${encodeURIComponent(tag)}`}
          >
            {tag}{' '}
            <span className="index-group-count">
              {counts.get(tag.toLowerCase()) ?? 0}
            </span>
          </AppLink>
        ))}
      </p>
    </>
  )
}
