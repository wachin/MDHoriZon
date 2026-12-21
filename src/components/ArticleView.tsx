import { useEffect, useRef, useState } from 'react'
import type { Article } from '../core/content/article'
import { relatedArticles } from '../core/content/related'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref, coverUrl, documentUrlOf } from '../core/content/urls'
import { readHeadings } from '../core/navigation/headings'
import type { ArticleHeading } from '../core/navigation/headings'
import { HeadingNavigator } from './HeadingNavigator'
import { MarkdownRenderer } from './MarkdownRenderer'
import { RelatedArticles } from './RelatedArticles'
import { relatedCards } from './relatedCards'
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
  const element = useRef<HTMLElement>(null)
  const [headings, setHeadings] = useState<ArticleHeading[]>([])

  useEffect(() => {
    setHeadings(readHeadings(element.current))
  }, [article.id])

  const related = relatedCards(relatedArticles(article, articles), {
    hrefFor: (other) => articleHref(routes, other, base),
    thumbnailFor: (other) => coverUrl(other, base),
  })

  const meta = [article.program, article.date]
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

        {(meta !== '' || article.description !== undefined) && (
          <header className="article-meta">
            {meta !== '' && <p className="article-meta-line">{meta}</p>}
            {article.description !== undefined && (
              <p className="article-description">{article.description}</p>
            )}
          </header>
        )}

        <article ref={element}>
          <MarkdownRenderer documentUrl={documentUrlOf(article, base)}>
            {article.body}
          </MarkdownRenderer>
        </article>

        <RelatedArticles cards={related} />
      </div>
    </div>
  )
}
