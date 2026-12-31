import { useEffect, useState } from 'react'
import type { Article } from '../core/content/article'
import { loadAllBodies } from '../core/content/bundled'
import { articlesWithTag, searchArticles } from '../core/content/search'
import type { SearchResult } from '../core/content/search'
import type { ContentRoutes } from '../core/content/urls'
import { SearchResultItem } from './SearchResultItem'
import { useSearch } from './router'
import { useLanguage, useText } from '../i18n/context'
import { languageSearchPath } from '../i18n/language'

export type SearchViewProps = {
  articles: Article[]
  routes: ContentRoutes
  base: string
}

/**
 * The search screen. The query lives in the address (`?q=`), so a search can be linked to and the
 * back button walks through the searches; the model's weight and accent-insensitive AND matching come
 * from `searchArticles`. Results mark the words they matched with `<mark>` — real text, never HTML —
 * and each one previews up to four matching lines (see `SearchResultItem`); the header dropdown stays
 * compact with the title and the per-word counts.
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
          wordCounts: [],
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
        {results.map((result) => (
          <SearchResultItem
            key={`${result.article.id}:${query}`}
            result={result}
            routes={routes}
            base={base}
            query={query}
          />
        ))}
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
