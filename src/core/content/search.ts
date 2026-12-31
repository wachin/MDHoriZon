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
 * - Every result breaks the query's text words down, one entry per distinct word and in the order
 *   they were typed: how many times the word occurs in the entry's text (title, description and
 *   body, with the title counted once — not again as the level-one heading inside the body) and in
 *   how many tags it appears (`tag (n)`). The matching is the search's own: accent- and
 *   case-insensitive, as a substring (`unspell` is in `hunspell`). A repeated query word (`linux
 *   linux`) is listed once; `tag:` filters are not text words and add no row; a word that matches
 *   only a tag reports `text: 0` with its tag count. The breakdown never changes the order.
 * - Results keep the manifest's order when scores tie, so the same search always returns the same list.
 */

import { firstHeading } from './article'
import type { Article } from './article'

export type SearchField = 'title' | 'tag' | 'description' | 'body'

export type SearchWordCount = {
  /** The word as the visitor typed it (the first time it appears in the query). */
  word: string
  /** Occurrences in the entry's text: title (once), description and body. */
  text: number
  /** How many of the entry's tags contain the word. */
  tags: number
}

export type SearchResult = {
  article: Article
  score: number
  /** The fields at least one query word was found in, in weighting order. */
  matchedIn: SearchField[]
  /**
   * One entry per distinct text word of the query, in the order they were typed. Empty when the
   * query only has a `tag:` filter (or is a tag list).
   */
  wordCounts: SearchWordCount[]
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

type QueryToken = { raw: string; word: string }

export function searchArticles(
  articles: Article[],
  query: string,
  options: { limit?: number } = {},
): SearchResult[] {
  // `tag:linux` restricts the query to articles carrying that tag; the rest of the words are searched
  // as usual, and a tag filter on its own lists every article with it.
  const textTokens: QueryToken[] = []
  const tagFilters: string[] = []

  for (const raw of query.trim().split(/\s+/)) {
    if (raw === '') continue

    const word = normalizeForSearch(raw)

    if (word === '') continue

    if (word.startsWith('tag:') && word.length > 4) {
      tagFilters.push(word.slice(4))
    } else {
      textTokens.push({ raw, word })
    }
  }

  // Every word is still required, duplicates included (as before); the breakdown lists each word once.
  const words = textTokens.map((token) => token.word)
  const distinctWords: QueryToken[] = []
  const seen = new Set<string>()

  for (const token of textTokens) {
    if (seen.has(token.word)) continue

    seen.add(token.word)
    distinctWords.push(token)
  }

  if (words.length === 0 && tagFilters.length === 0) return []

  // Word counts are computed after slicing: a common word can match hundreds of articles, and only
  // the returned ones need the breakdown.
  const results: Array<Omit<SearchResult, 'wordCounts'>> = []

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
    wordCounts:
      distinctWords.length === 0
        ? []
        : distinctWords.map((token) => ({
            word: token.raw,
            ...countWord(result.article, token.word),
          })),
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
    normalizeForSearch(article.description ?? ''),
    normalizeForSearch(article.body),
  ]

  if (!titleInBody) texts.push(normalizeForSearch(article.title))

  return texts
}

/** Counts text occurrences and containing tags for one normalised word. */
function countWord(
  article: Article,
  word: string,
): { text: number; tags: number } {
  const texts = countableText(article)
  let text = 0

  for (const field of texts) {
    let from = 0

    for (;;) {
      const at = field.indexOf(word, from)

      if (at === -1) break

      text += 1
      from = at + word.length
    }
  }

  const tags = article.tags.filter((tag) =>
    normalizeForSearch(tag).includes(word),
  ).length

  return { text, tags }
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
