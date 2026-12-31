/**
 * Search over the manifest.
 *
 * This is the *query*, not the interface: Phase 13 owns the search screen and result highlighting. What
 * is fixed here is the behaviour a reader can rely on, so that a later interface cannot quietly change
 * what "found" means.
 *
 * ## The rules
 *
 * - Every word in the query must match somewhere (AND, not OR). A search that widens with every word
 *   typed is how a reader ends up scrolling a list of everything.
 * - Matching ignores case and accents, because a Spanish library is searched by people who type
 *   `guia` as often as `guía`.
 * - Fields are weighted: a title match beats a tag, a tag beats the summary, the summary beats the body.
 * - Every result also says how many times the query's text words occur in the entry: the same
 *   accent- and case-insensitive matching as the search, over the title, tags, description and
 *   body. The title is the page's level-one heading, so it is counted once (not once as the title
 *   and again as the heading inside the body). A repeated query word (`linux linux`) is counted
 *   once, `tag:` filters are not text words and add nothing, and the count never changes the order.
 * - Results keep the manifest's order when scores tie, so the same search always returns the same list.
 */

import { firstHeading } from './article'
import type { Article } from './article'

export type SearchField = 'title' | 'tag' | 'description' | 'body'

export type SearchResult = {
  article: Article
  score: number
  /** The fields at least one query word was found in, in weighting order. */
  matchedIn: SearchField[]
  /**
   * How many times the query's text words appear in the entry, with the same accent- and
   * case-insensitive matching as the search. Zero when the query only has a `tag:` filter.
   */
  occurrences: number
}

/** Weights are relative, not absolute: only their order matters. */
const WEIGHTS: Record<SearchField, number> = {
  title: 10,
  tag: 6,
  description: 3,
  body: 1,
}

/** Lowercases and removes accents, so `guía` and `guia` are the same word. */
export function normalizeForSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

export function searchArticles(
  articles: Article[],
  query: string,
  options: { limit?: number } = {},
): SearchResult[] {
  const tokens = normalizeForSearch(query)
    .split(/\s+/)
    .filter((word) => word !== '')

  // `tag:linux` restricts the query to articles carrying that tag; the rest of the words are searched
  // as usual, and a tag filter on its own lists every article with it.
  const tagFilters = tokens
    .filter((token) => token.startsWith('tag:') && token.length > 4)
    .map((token) => token.slice(4))
  const words = tokens.filter(
    (token) => !(token.startsWith('tag:') && token.length > 4),
  )

  if (words.length === 0 && tagFilters.length === 0) return []

  // Occurrences are counted after slicing: a common word can match hundreds of articles, and only
  // the returned ones need the number.
  const results: Array<Omit<SearchResult, 'occurrences'>> = []

  for (const article of articles) {
    if (!tagFilters.every((tag) => article.tags.some((own) => normalizeForSearch(own) === tag))) {
      continue
    }

    if (words.length === 0) {
      results.push({ article, score: 0, matchedIn: ['tag'] })
      continue
    }

    const fields = fieldsOf(article)
    let score = 0
    const matchedIn = new Set<SearchField>()
    let matchedEveryWord = true

    for (const word of words) {
      let best: { field: SearchField; score: number } | null = null

      for (const [field, text] of fields) {
        const points = scoreField(text, word, field)

        if (points > 0 && (best === null || points > best.score)) {
          best = { field, score: points }
        }
      }

      if (best === null) {
        matchedEveryWord = false
        break
      }

      score += best.score
      matchedIn.add(best.field)
    }

    if (!matchedEveryWord) continue

    results.push({
      article,
      score,
      matchedIn: (['title', 'tag', 'description', 'body'] as const).filter(
        (field) => matchedIn.has(field),
      ),
    })
  }

  // A stable sort keeps the manifest's order for equal scores.
  results.sort((left, right) => right.score - left.score)

  const shown =
    options.limit === undefined ? results : results.slice(0, options.limit)

  return shown.map((result) => ({
    ...result,
    occurrences:
      words.length === 0 ? 0 : countOccurrences(result.article, words),
  }))
}

/** The articles of the given list that carry a tag (whole tag, accent- and case-insensitive). */
export function articlesWithTag(
  articles: readonly Article[],
  tag: string,
): Article[] {
  const wanted = normalizeForSearch(tag.trim())

  return articles.filter((article) =>
    article.tags.some((own) => normalizeForSearch(own) === wanted),
  )
}

function fieldsOf(article: Article): Array<[SearchField, string]> {
  return [
    ['title', normalizeForSearch(article.title)],
    ['tag', normalizeForSearch(article.tags.join(' '))],
    ['description', normalizeForSearch(article.description ?? '')],
    ['body', normalizeForSearch(article.body)],
  ]
}

/**
 * The entry's text for counting, normalised. The body usually starts with the same heading as the
 * title (`firstHeading` takes the title from it), so the title is only added separately when the
 * body does not already carry it: the page shows that heading once.
 */
function countableText(article: Article): string[] {
  const heading = firstHeading(article.body)
  const titleInBody =
    heading !== undefined &&
    normalizeForSearch(heading) === normalizeForSearch(article.title)
  const texts = [
    normalizeForSearch(article.tags.join(' ')),
    normalizeForSearch(article.description ?? ''),
    normalizeForSearch(article.body),
  ]

  if (!titleInBody) texts.push(normalizeForSearch(article.title))

  return texts
}

/**
 * Counts non-overlapping occurrences of each distinct query word across the entry, with the same
 * accent- and case-insensitive substring matching the search uses (`unspell` finds `hunspell`).
 */
function countOccurrences(article: Article, words: readonly string[]): number {
  const texts = countableText(article)
  let total = 0

  for (const word of new Set(words)) {
    for (const text of texts) {
      let from = 0

      for (;;) {
        const at = text.indexOf(word, from)

        if (at === -1) break

        total += 1
        from = at + word.length
      }
    }
  }

  return total
}

/** How well one word matches one field: a whole word beats a prefix, which beats a substring. */
function scoreField(text: string, word: string, field: SearchField): number {
  if (text === '') return 0

  const weight = WEIGHTS[field]

  if (text === word) return weight * 3
  if (new RegExp(`(?:^|\\s)${escapeRegExp(word)}`).test(text)) return weight * 2
  if (text.includes(word)) return weight

  return 0
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
