import { useEffect, useRef, useState } from 'react'
import type { Article } from '../core/content/article'
import { hasLevelOneHeading } from '../core/content/article'
import { latestArticles, relatedArticles } from '../core/content/related'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref, coverUrl, documentUrlOf } from '../core/content/urls'
import { loadArticleBody } from '../core/content/bundled'
import { historyArticle } from '../core/content/history'
import { readHeadings } from '../core/navigation/headings'
import type { ArticleHeading } from '../core/navigation/headings'
import { HeadingNavigator } from './HeadingNavigator'
import { MarkdownRenderer } from './MarkdownRenderer'
import { RelatedArticles } from './RelatedArticles'
import { ArticlePager } from './ArticlePager'
import { Comments } from './Comments'
import { HistoryBlock } from './HistoryBlock'
import { AppLink } from './AppLink'
import { ArticleTags } from './ArticleTags'
import { TagCloud } from './TagCloud'
import { relatedCards } from './relatedCards'
import { useLanguage, useText } from '../i18n/context'
import { formatDate } from '../i18n/date'
import {
  positionOf,
  rememberPosition,
  rememberRead,
} from '../core/navigation/reading-state'
import { TableOfContents } from './TableOfContents'

export type ArticleViewProps = {
  article: Article
  articles: readonly Article[]
  routes: ContentRoutes
  base: string
}

/**
 * One article: its own metadata line, the rendered document, the outline beside it, and the related
 * articles below.
 *
 * The heading outline is read from the rendered document after React commits it — the ids `rehype-slug`
 * generated are the only correct anchors, and reading them is cheaper and safer than slugging the
 * Markdown a second time.
 *
 * The document's own `# ` heading is the page's `h1`: the article body carries it, so the page does not
 * repeat the title above it.
 */
export function ArticleView({
  article,
  articles,
  routes,
  base,
}: ArticleViewProps) {
  const language = useLanguage()
  const t = useText()
  const element = useRef<HTMLElement>(null)
  const [headings, setHeadings] = useState<ArticleHeading[]>([])
  const [bodyVersion, setBodyVersion] = useState(0)

  // Phase 14: the body is not in the client manifest; the chunk arrives when the article is opened
  // (in dev and tests it is already there, so this is a no-op).
  useEffect(() => {
    if (article.body !== '') return

    let cancelled = false

    void loadArticleBody(article).then(() => {
      if (!cancelled) setBodyVersion((value) => value + 1)
    })

    return () => {
      cancelled = true
    }
  }, [article.id, article])

  useEffect(() => {
    setHeadings(readHeadings(element.current))
    rememberRead(article.id)

    // Where the reader stopped last time, in this browser only.
    const saved = positionOf(article.id)
    if (saved > 0) document.documentElement.scrollTop = saved
  }, [article.id, bodyVersion])

  // Remember the position while reading; the scroll is passive and the write is throttled to a timer.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined

    const onScroll = (): void => {
      clearTimeout(timer)
      timer = setTimeout(
        () => rememberPosition(article.id, window.scrollY),
        200,
      )
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(timer)
      rememberPosition(article.id, window.scrollY)
    }
  }, [article.id])

  const neighbours = relatedArticles(article, articles)
  const history = historyArticle(articles, language)
  const related = relatedCards(
    neighbours.length > 0 ? neighbours : latestArticles(article, articles),
    {
      hrefFor: (other) => articleHref(routes, other, base),
      thumbnailFor: (other) => coverUrl(other, base),
    },
  )

  const meta = [article.program, formatDate(article.date, language)]
    .filter((part): part is string => part !== undefined && part !== '')
    .join(' · ')

  return (
    <div className="page-layout">
      <aside className="heading-sidebar">
        <HeadingNavigator headings={headings} />
      </aside>

      <div className="page-content">
        <div className="page-toc-narrow">
          <TableOfContents headings={headings} />
        </div>

        {/* The frontmatter `description` is the meta description for search engines and the summary on
            cards; it is not repeated at the top of the article itself. The article's own tags take the
            place the Save button had (Phase 28). */}
        <header className="article-meta">
          {(meta !== '' || history !== undefined) && (
            <p className="article-meta-line">
              {meta}
              {meta !== '' && history !== undefined && ' - '}
              {history !== undefined && (
                <>
                  {t('byAuthor')}{' '}
                  <AppLink href={articleHref(routes, history, base)}>
                    Washington Indacochea Delgado
                  </AppLink>
                </>
              )}
            </p>
          )}
          <ArticleTags tags={article.tags} articles={articles} base={base} />
        </header>

        <article ref={element}>
          {!hasLevelOneHeading(article.body) && (
            <h1 className="article-title">{article.title}</h1>
          )}
          <MarkdownRenderer documentUrl={documentUrlOf(article, base)}>
            {article.body}
          </MarkdownRenderer>
        </article>

        <RelatedArticles
          cards={related}
          heading={t(
            neighbours.length > 0 ? 'relatedArticles' : 'latestArticles',
          )}
        />

        {history !== undefined && history.id !== article.id && (
          <HistoryBlock history={history} base={base} />
        )}

        <Comments identifier={article.id} />

        <ArticlePager
          article={article}
          articles={articles}
          routes={routes}
          base={base}
        />

        <div className="article-tags">
          <TagCloud articles={articles} base={base} />
        </div>
      </div>

      <aside className="tag-sidebar" aria-label={t('tagsTitle')}>
        <TagCloud articles={articles} base={base} />
      </aside>
    </div>
  )
}
