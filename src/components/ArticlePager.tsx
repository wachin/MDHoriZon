import type { Article } from '../core/content/article'
import { readNavigation } from '../core/content/manifest'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref } from '../core/content/urls'
import { AppLink } from './AppLink'
import { useText } from '../i18n/context'

export type ArticlePagerProps = {
  article: Article
  articles: readonly Article[]
  routes: ContentRoutes
  base: string
}

/** Previous and next in the manifest order — derived, never declared (see readNavigation). */
export function ArticlePager({
  article,
  articles,
  routes,
  base,
}: ArticlePagerProps) {
  const t = useText()
  const entry = readNavigation([...articles]).find(
    (link) => link.id === article.id,
  )

  if (entry === undefined || (entry.previous === null && entry.next === null))
    return null

  return (
    <nav className="article-pager" aria-label={t('articleNavigation')}>
      {entry.previous !== null ? (
        <AppLink
          className="article-pager-link"
          href={articleHref(routes, entry.previous, base)}
        >
          <span className="article-pager-direction">
            {t('previousArticle')}
          </span>
          <span className="article-pager-title">{entry.previous.title}</span>
        </AppLink>
      ) : (
        <span />
      )}
      {entry.next !== null ? (
        <AppLink
          className="article-pager-link article-pager-next"
          href={articleHref(routes, entry.next, base)}
        >
          <span className="article-pager-direction">{t('nextArticle')}</span>
          <span className="article-pager-title">{entry.next.title}</span>
        </AppLink>
      ) : (
        <span />
      )}
    </nav>
  )
}
