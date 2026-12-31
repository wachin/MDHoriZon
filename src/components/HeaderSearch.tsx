import { useEffect, useRef, useState } from 'react'
import type { Article } from '../core/content/article'
import { highlightText, snippetAround } from '../core/content/highlight'
import { loadAllBodies } from '../core/content/bundled'
import { searchArticles } from '../core/content/search'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref } from '../core/content/urls'
import { AppLink } from './AppLink'
import { navigate } from './router'
import { useLanguage, useText } from '../i18n/context'
import { formatDate } from '../i18n/date'
import { languageSearchPath } from '../i18n/language'

export type HeaderSearchProps = {
  articles: Article[]
  routes: ContentRoutes
  base: string
}

/**
 * Search in the header: type straight into it and a panel drops down — the latest matches as you
 * type, and, while it is empty, what the query language actually understands (the hint panel).
 *
 * The page does not go away to search: results open in the panel and a result link takes you to the
 * article. Enter (or "See all results") goes to `/search/?q=…` when you want the full list, which is
 * the same screen the query is shareable from.
 */
export function HeaderSearch({ articles, routes, base }: HeaderSearchProps) {
  const language = useLanguage()
  const t = useText()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [, setBodiesVersion] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  // The body text is a separate, lazily-loaded chunk: fetch it once when the reader starts a search.
  // `loadAllBodies` fills the articles in place, so the state bump re-renders and the search below
  // runs again with them: the results gain body matches and the occurrence counts include the body.
  // Dev/tests already have every body.
  const ensureBodies = (): void => {
    if (!articles.some((article) => article.body === '')) return

    void loadAllBodies(articles).then(() =>
      setBodiesVersion((value) => value + 1),
    )
  }

  const results = searchArticles(articles, query, { limit: 6 })

  const trimmed = query.trim()

  useEffect(() => {
    if (!open) return

    const onPointer = (event: MouseEvent): void => {
      if (
        root.current !== null &&
        !root.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const fullSearch = (): void => {
    if (trimmed === '') return
    navigate(
      `${languageSearchPath(language, base)}?q=${encodeURIComponent(trimmed)}`,
    )
    setOpen(false)
  }

  return (
    <div className="header-search" ref={root}>
      <form
        className="header-search-form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          fullSearch()
        }}
      >
        <input
          className="header-search-input"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
            ensureBodies()
          }}
          onFocus={() => {
            setOpen(true)
            ensureBodies()
          }}
          placeholder={t('searchPlaceholder')}
          aria-label={t('searchLabel')}
          aria-expanded={open}
          aria-controls="header-search-panel"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      {open && (
        <div className="header-search-panel" id="header-search-panel">
          {trimmed === '' ? (
            <div className="header-search-hints">
              <p className="header-search-hints-title">{t('howToSearch')}</p>
              <ul>
                <li>{t('hintEveryWord')}</li>
                <li>{t('hintTag')}</li>
                <li>{t('hintTagWords')}</li>
              </ul>
              <p className="header-search-hints-note">{t('hintNote')}</p>
            </div>
          ) : (
            <>
              <ul className="header-search-results">
                {results.map(({ article, occurrences }) => (
                  <li key={article.id}>
                    <AppLink
                      className="header-search-result"
                      href={articleHref(routes, article, base)}
                      onClick={() => setOpen(false)}
                    >
                      <span className="header-search-result-title">
                        {highlightText(article.title, query).map(
                          (part, index) =>
                            part.match ? (
                              <mark key={index}>{part.text}</mark>
                            ) : (
                              part.text
                            ),
                        )}
                      </span>
                      <span className="header-search-result-meta">
                        {occurrences > 0 && (
                          <>
                            <span className="header-search-result-count">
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
                        {[article.program, formatDate(article.date, language)]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                      {article.description !== undefined && (
                        <span className="header-search-result-summary">
                          {highlightText(
                            snippetAround(article.description, query, 60),
                            query,
                          ).map((part, index) =>
                            part.match ? (
                              <mark key={index}>{part.text}</mark>
                            ) : (
                              part.text
                            ),
                          )}
                        </span>
                      )}
                    </AppLink>
                  </li>
                ))}
              </ul>
              {results.length === 0 && (
                <p className="header-search-empty">
                  {t('noResults', { query: trimmed })}
                </p>
              )}
              <AppLink
                className="header-search-all"
                href={`${languageSearchPath(language, base)}?q=${encodeURIComponent(trimmed)}`}
                onClick={() => setOpen(false)}
              >
                {results.length === 0
                  ? t('openSearchPage')
                  : t('seeAllResults')}
              </AppLink>
            </>
          )}
        </div>
      )}
    </div>
  )
}
