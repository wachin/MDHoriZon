import { normalizeForSearch } from './search'

export type TextPart = { text: string; match: boolean }

/**
 * Splits a text into matched and unmatched runs for a search query, so a result can mark the words
 * it matched without ever touching HTML: the caller renders `match` runs as `<mark>`.
 *
 * Matching is accent- and case-insensitive like the search itself; the original characters are kept.
 * Overlapping words are merged (the longest match wins from left to right).
 */
export function highlightText(text: string, query: string): TextPart[] {
  const words = normalizeForSearch(query)
    .split(/\s+/)
    .filter((word) => word !== '')
    .sort((left, right) => right.length - left.length)

  if (words.length === 0 || text === '') return [{ text, match: false }]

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

  for (const word of words) {
    let from = 0

    for (;;) {
      const at = haystack.indexOf(word, from)

      if (at === -1) break

      const start = origin[at]
      const end = origin[at + word.length - 1] + 1

      ranges.push([start, end])
      from = at + word.length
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

/** The text around the first match, so a result shows the words in context rather than the opening. */
export function snippetAround(text: string, query: string, radius = 90): string {
  const words = normalizeForSearch(query).split(/\s+/).filter(Boolean)
  const folded = normalizeForSearch(text)
  const at = Math.min(
    ...words.map((word) => {
      const index = folded.indexOf(word)
      return index === -1 ? Number.POSITIVE_INFINITY : index
    }),
  )

  if (!Number.isFinite(at) || at <= radius) return text

  return `…${text.slice(at - radius)}`
}
