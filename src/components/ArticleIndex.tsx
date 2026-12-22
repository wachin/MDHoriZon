import type { Article } from '../core/content/article'
import type { ContentRoutes } from '../core/content/urls'
import { buildTagIndex } from '../core/content/manifest'
import { articleHref, coverUrl, slugOf } from '../core/content/urls'
import { useReadingState } from './useReadingState'
import { AppLink } from './AppLink'

export type ArticleIndexProps = {
  articles: readonly Article[]
  routes: ContentRoutes
  base: string
}

type Group = {
  program: string
  slug: string
  articles: Article[]
}

/**
 * Every article, grouped by the programme folder it lives in.
 *
 * The grouping is the folder structure the author already has — no second field to keep in agreement
 * (ADR 0009). Inside a group the manifest order holds: what the author ordered, then newest first.
 */
export function ArticleIndex({ articles, routes, base }: ArticleIndexProps) {
  const groups = groupByProgram(articles)
  const tags = buildTagIndex([...articles]).slice(0, 24)
  const reading = useReadingState()
  const byId = new Map(articles.map((article) => [article.id, article]))
  const recent = reading.recent
    .map((id) => byId.get(id))
    .filter((a): a is Article => a !== undefined)
  const bookmarks = reading.bookmarks
    .map((id) => byId.get(id))
    .filter((a): a is Article => a !== undefined)

  return (
    <div className="index">
      <header className="index-header">
        <h1>Articles</h1>
        <p className="index-count">
          {articles.length} articles in {groups.length} programmes
        </p>
      </header>

      {(recent.length > 0 || bookmarks.length > 0) && (
        <section className="index-group" aria-label="Your reading">
          {recent.length > 0 && (
            <p className="index-count">
              <strong>Recently read:</strong>{' '}
              {recent.slice(0, 5).map((article, index) => (
                <span key={article.id}>
                  {index > 0 ? ' · ' : ''}
                  <AppLink href={articleHref(routes, article, base)}>
                    {article.title}
                  </AppLink>
                </span>
              ))}
            </p>
          )}
          {bookmarks.length > 0 && (
            <p className="index-count">
              <strong>Bookmarks:</strong>{' '}
              {bookmarks.map((article, index) => (
                <span key={article.id}>
                  {index > 0 ? ' · ' : ''}
                  <AppLink href={articleHref(routes, article, base)}>
                    {article.title}
                  </AppLink>
                </span>
              ))}
            </p>
          )}
        </section>
      )}

      {tags.length > 0 && (
        <p className="index-count tag-cloud">
          {tags.map(({ tag, articles: tagged }) => (
            <AppLink
              key={tag}
              className="tag-chip"
              href={`${base}search/?q=${encodeURIComponent(tag)}`}
            >
              {tag} <span className="index-group-count">{tagged.length}</span>
            </AppLink>
          ))}
        </p>
      )}

      {groups.map((group) => (
        <section
          className="index-group"
          key={group.program}
          aria-labelledby={`program-${group.slug}`}
        >
          <h2 className="index-group-title" id={`program-${group.slug}`}>
            {group.program}
            <span className="index-group-count">{group.articles.length}</span>
          </h2>
          <ul className="index-cards">
            {group.articles.map((article) => (
              <li key={article.id}>
                <AppLink
                  className="index-card"
                  href={articleHref(routes, article, base)}
                >
                  <img
                    className="index-card-cover"
                    src={coverUrl(article, base)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="index-card-title">{article.title}</span>
                  {article.description !== undefined && (
                    <span className="index-card-description">
                      {article.description}
                    </span>
                  )}
                  {article.date !== undefined && (
                    <span className="index-card-meta">{article.date}</span>
                  )}
                </AppLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function groupByProgram(articles: readonly Article[]): Group[] {
  const groups = new Map<string, Article[]>()

  for (const article of articles) {
    const program = article.program ?? 'Other'
    const list = groups.get(program)

    if (list === undefined) groups.set(program, [article])
    else list.push(article)
  }

  return [...groups.entries()]
    .map(([program, list]) => ({
      program,
      slug: slugOf(program) === '' ? 'other' : slugOf(program),
      articles: list,
    }))
    .sort((left, right) => left.program.localeCompare(right.program, 'es'))
}
