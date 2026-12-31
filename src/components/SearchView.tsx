import { useEffect, useState } from 'react'
import type { Article } from '../core/content/article'
import { loadAllBodies } from '../core/content/bundled'
import { highlightText, snippetAround } from '../core/content/highlight'
import { articlesWithTag, searchArticles } from '../core/content/search'
import type { SearchResult } from '../core/content/search'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref, coverUrl } from '../core/content/urls'
import { AppLink } from './AppLink'
import { useSearch } from './router'
import { useLanguage, useText } from '../i18n/context'
import { formatDate } from '../i18n/date'
import { languageSearchPath } from '../i18n/language'

export type SearchViewProps = {
  articles: Article[]
  routes: ContentRoutes
  base: string
}

/**
 * The search screen. The query lives in the address (`?q=`), so a search can be linked to and the
 * back button walks through the searches; the model's weight and accent-insensitive AND matching come
 * from `searchArticles`. Results mark the words they matched with `<mark>` — real text, never HTML.
 */
export function SearchView({ articles, routes, base }: SearchViewProps) {
  const language = useLanguage()
  const t = useText()
  const search = useSearch()
  const params = new URLSearchParams(search)
  // A tag chip opens `?tag=`: the list of the articles that carry that tag, not a text search. The
  // search box still works from there — submitting it goes to a `?q=` search.
  const tag = (params.get('tag') ?? '').trim()
  const query = tag === '' ? (params.get('q') ?? '') : ''
  const [, setBodiesVersion] = useState(0)

  // The full result list searches body text: bring the bodies chunk in when this screen opens.
  useEffect(() => {
    if (!articles.some((article) => article.body === '')) return

    let cancelled = false

    void loadAllBodies(articles).then(() => {
      if (!cancelled) setBodiesVersion((value) => value + 1)
    })

    return () => {
      cancelled = true
    }
  }, [articles])

  const results: SearchResult[] =
    tag === ''
      ? searchArticles(articles, query, { limit: 30 })
      : articlesWithTag(articles, tag).map((article) => ({
          article,
          score: 0,
          matchedIn: [],
          occurrences: 0,
        }))
  const words = query.trim().split(/\s+/).filter(Boolean)

  return (
    <div className="search">
      <header className="index-header">
        <h1>{t('searchTitle')}</h1>
        <form
          className="search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            const next = String(
              new FormData(event.currentTarget).get('q') ?? '',
            ).trim()
            window.history.pushState(
              null,
              '',
              `${languageSearchPath(language, base)}${next === '' ? '' : `?q=${encodeURIComponent(next)}`}`,
            )
            window.dispatchEvent(new PopStateEvent('popstate'))
          }}
        >
          <input
            className="search-input"
            name="q"
            key={query}
            type="search"
            defaultValue={query}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchLibraryLabel')}
            autoFocus
          />
          <button className="search-submit" type="submit">
            {t('searchButton')}
          </button>
        </form>
        {tag !== '' && (
          <p className="index-count" role="status">
            {t(tagResultsKey(results.length), { count: results.length, tag })}
          </p>
        )}
        {tag === '' && query !== '' && (
          <p className="index-count" role="status">
            {results.length === 0
              ? t('noResults', { query })
              : t(results.length === 1 ? 'resultsOne' : 'resultsMany', {
                  count: results.length,
                  query,
                })}
          </p>
        )}
      </header>

      <ul className="search-results">
        {results.map(({ article, matchedIn, occurrences }) => {
          const summary = snippetAround(article.description ?? '', query)

          return (
            <li key={article.id} className="search-result">
              <AppLink
                className="search-result-link"
                href={articleHref(routes, article, base)}
              >
                <img
                  className="search-result-cover"
                  src={coverUrl(article, base)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="search-result-body">
                  <span className="search-result-title">
                    {highlightText(article.title, query).map((part, index) =>
                      part.match ? (
                        <mark key={index}>{part.text}</mark>
                      ) : (
                        part.text
                      ),
                    )}
                  </span>
                  {summary !== '' && (
                    <span className="search-result-summary">
                      {highlightText(summary, query).map((part, index) =>
                        part.match ? (
                          <mark key={index}>{part.text}</mark>
                        ) : (
                          part.text
                        ),
                      )}
                    </span>
                  )}
                  <span className="search-result-meta">
                    {occurrences > 0 && (
                      <>
                        <span className="search-result-count">
                          {t(
                            occurrences === 1
                              ? 'occurrencesOne'
                              : 'occurrencesMany',
                            { count: occurrences },
                          )}
                        </span>
                        {' · '}
                      </>
                    )}
                    {[
                      article.program,
                      formatDate(article.date, language),
                      matchedIn.join(', '),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </span>
              </AppLink>
            </li>
          )
        })}
      </ul>
      {tag === '' &&
        query !== '' &&
        words.length > 0 &&
        results.length === 0 && (
          <p className="index-count">{t('tryFewerWords')}</p>
        )}
    </div>
  )
}

function tagResultsKey(count: number): 'tagResultsOne' | 'tagResultsMany' {
  return count === 1 ? 'tagResultsOne' : 'tagResultsMany'
}
