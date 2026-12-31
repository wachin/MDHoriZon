import type { SearchWordCount } from '../core/content/search'

/**
 * The per-word breakdown of a search result: for every distinct word of the query, in the order it
 * was typed, how many times it appears in the entry's text and how many tags contain it, shown as
 * `palabra (n)  tag (n)` — with zeros included, because "tag (0)" is information too.
 *
 * Kept in one component so the full search screen and the header's dropdown always agree on the
 * format; the styles are `.search-word-count*` in `index.css`. It is plain text inside the result
 * link, so assistive technology reads the numbers as part of the result.
 */
export function SearchWordCounts({
  counts,
}: {
  counts: readonly SearchWordCount[]
}) {
  if (counts.length === 0) return null

  return (
    <span className="search-word-counts">
      {counts.map(({ word, text, tags }) => (
        <span key={word} className="search-word-count">
          <span className="search-word-count-word">{word}</span> ({text}){' '}
          <span className="search-word-count-tags">tag ({tags})</span>
        </span>
      ))}
    </span>
  )
}
