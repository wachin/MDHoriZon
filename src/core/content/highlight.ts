import { findTermMatches, normalizeForSearch, searchTerms } from './search'

export type TextPart = { text: string; match: boolean }

/**
 * Splits a text into matched and unmatched runs for a search query, so a result can mark the words
 * it matched without ever touching HTML: the caller renders `match` runs as `<mark>`.
 *
 * Matching is accent- and case-insensitive like the search itself; the original characters are kept.
 * A word in double quotes is highlighted only where it is a whole word (`"jack"` marks `jack`, not
 * the `jack` inside `qjackctl`), exactly as it matches. Overlapping words are merged (the longest
 * match wins from left to right).
 */
export function highlightText(text: string, query: string): TextPart[] {
  const terms = searchTerms(query).sort(
    (left, right) => right.word.length - left.word.length,
  )

  if (terms.length === 0 || text === '') return [{ text, match: false }]

  // A parallel normalised string with a map back to original indices: NFD can change lengths.
  const normalised: string[] = []
  const origin: number[] = []

  for (let index = 0; index < text.length; index += 1) {
    const folded = normalizeForSearch(text[index])

    for (const char of folded) {
      normalised.push(char)
      origin.push(index)
    }
  }

  const haystack = normalised.join('')
  const ranges: Array<[number, number]> = []

  for (const term of terms) {
    for (const at of findTermMatches(haystack, term)) {
      const start = origin[at]
      const end = origin[at + term.word.length - 1] + 1

      ranges.push([start, end])
    }
  }

  if (ranges.length === 0) return [{ text, match: false }]

  ranges.sort((left, right) => left[0] - right[0])

  const parts: TextPart[] = []
  let cursor = 0

  for (const [start, end] of ranges) {
    if (start > cursor) parts.push({ text: text.slice(cursor, start), match: false })

    const from = Math.max(start, cursor)

    if (end > from) {
      parts.push({ text: text.slice(from, end), match: true })
      cursor = end
    }
  }

  if (cursor < text.length) parts.push({ text: text.slice(cursor), match: false })

  return parts.filter((part) => part.text !== '')
}

/**
 * A readable excerpt around the matches, for the preview lines of a search result. Short lines come
 * back whole; a long line is cut around its matches (all of them when they fit, otherwise the first
 * one) with an ellipsis on the open side(s), so a 400-character paragraph does not flood the result.
 * The cut is moved to a space when that does not lose a match, so words are not split. The caller
 * highlights the result: every searched word inside the excerpt is still marked.
 */
export function excerptAround(text: string, query: string, max = 220): string {
  if (text.length <= max) return text

  const parts = highlightText(text, query)
  const ranges: Array<[number, number]> = []
  let at = 0

  for (const part of parts) {
    if (part.match) ranges.push([at, at + part.text.length])

    at += part.text.length
  }

  if (ranges.length === 0) {
    return `${text.slice(0, max - 1).trimEnd()}…`
  }

  const first = ranges[0]
  const last = ranges[ranges.length - 1]
  let start: number
  let end: number

  if (last[1] - first[0] <= max - 40) {
    // Every match fits with some context on both sides.
    start = Math.max(0, first[0] - 20)
    end = Math.min(text.length, last[1] + 20)
  } else {
    // Too far apart: keep the first match and the text that follows it.
    start = Math.max(0, first[0] - 40)
    end = Math.min(text.length, start + max)
    if (end < first[1]) end = Math.min(text.length, first[1])
  }

  if (start > 0) {
    const space = text.indexOf(' ', start)

    if (space !== -1 && space < first[0]) start = space + 1
  }

  if (end < text.length) {
    let lastIncludedEnd = first[1]

    for (const [, rangeEnd] of ranges) {
      if (rangeEnd <= end) lastIncludedEnd = Math.max(lastIncludedEnd, rangeEnd)
    }

    const space = text.lastIndexOf(' ', end)

    if (space !== -1 && space > lastIncludedEnd) end = space
  }

  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''

  return `${prefix}${text.slice(start, end).trim()}${suffix}`
}

/** The text around the first match, so a result shows the words in context rather than the opening. */
export function snippetAround(text: string, query: string, radius = 90): string {
  let at = 0

  for (const part of highlightText(text, query)) {
    if (part.match) {
      return at <= radius ? text : `…${text.slice(Math.max(0, at - radius))}`
    }

    at += part.text.length
  }

  return text
}
