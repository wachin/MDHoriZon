import { useState } from 'react'
import type { SearchResult } from '../core/content/search'
import { matchedLines, selectLines } from '../core/content/search'
import {
  excerptAround,
  highlightText,
  snippetAround,
} from '../core/content/highlight'
import type { ContentRoutes } from '../core/content/urls'
import { articleHref, coverUrl } from '../core/content/urls'
import { useLanguage, useText } from '../i18n/context'
import { formatDate } from '../i18n/date'
import { AppLink } from './AppLink'
import { SearchWordCounts } from './SearchWordCounts'

/** Marks every searched word in `text` with `<mark>`; the text is a plain string, never HTML. */
function Highlighted({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlightText(text, query).map((part, index) =>
        part.match ? <mark key={index}>{part.text}</mark> : part.text,
      )}
    </>
  )
}

/**
 * One result of the full search screen.
 *
 * The title and the per-word counts come first; under them, up to four preview lines from the
 * description and the body where the searched words appear (a line with several words shows once,
 * with all of them marked). When more lines exist, a "Show more (n)" button — outside the link, so it
 * expands without navigating — reveals the rest and becomes "Show less". A result whose words only
 * match the title or the tags keeps the description as a summary instead.
 */
export function SearchResultItem({
  result,
  routes,
  base,
  query,
}: {
  result: SearchResult
  routes: ContentRoutes
  base: string
  query: string
}) {
  const { article, matchedIn, wordCounts } = result
  const language = useLanguage()
  const t = useText()
  const [expanded, setExpanded] = useState(false)

  const allLines = matchedLines(article, query)
  const preview = selectLines(allLines, query)
  const hidden = allLines.length - preview.length
  const lines = expanded ? allLines : preview
  // Nothing to preview (the words matched only the title or the tags): keep the description as context.
  const summary =
    allLines.length === 0 ? snippetAround(article.description ?? '', query) : ''

  return (
    <li className="search-result">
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
            <Highlighted text={article.title} query={query} />
          </span>
          <SearchWordCounts counts={wordCounts} />
          {lines.length > 0 && (
            <span className="search-result-lines">
              {lines.map((line, index) => (
                <span className="search-result-line" key={`${index}:${line}`}>
                  <Highlighted
                    text={excerptAround(line, query)}
                    query={query}
                  />
                </span>
              ))}
            </span>
          )}
          {summary !== '' && (
            <span className="search-result-summary">
              <Highlighted text={summary} query={query} />
            </span>
          )}
          <span className="search-result-meta">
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
      {hidden > 0 && (
        <button
          type="button"
          className="search-result-more"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded
            ? t('showFewerLines')
            : t('showMoreLines', { count: hidden })}
        </button>
      )}
    </li>
  )
}
