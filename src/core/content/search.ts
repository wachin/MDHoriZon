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
 * - Matching, counting and line previews all read the same **readable text**: the Markdown is
 *   cleaned first (headings, list and emphasis marks, links — keeping their label — and inline code
 *   are reduced to the words a reader sees; image targets, link URLs, reference definitions and
 *   URL-only lines are dropped; tables become their cells; code lines are kept). A word that only
 *   appears inside a URL or an image target is not a match.
 * - Fields are weighted: a title match beats a tag, a tag beats the summary, the summary beats the body.
 * - Every result breaks the query's text words down, one entry per distinct word and in the order
 *   they were typed: how many times the word occurs in the readable text (title, description and
 *   body, with the title counted once — its level-one heading is not counted again) and in how many
 *   tags it appears (`tag (n)`). A repeated query word (`linux linux`) is listed once; `tag:`
 *   filters are not text words and add no row; a word that matches only a tag reports `text: 0` with
 *   its tag count. The breakdown never changes the order.
 * - `matchedLines` returns the cleaned lines that contain at least one searched word (description
 *   first, then the body in order, duplicates removed) and `selectLines` picks the preview: up to
 *   four lines, making sure every searched word that has a line gets one; the rest wait behind the
 *   search screen's "Show more".
 * - Results keep the manifest's order when scores tie, so the same search always returns the same list.
 */

import type { Article } from './article'

export type SearchField = 'title' | 'tag' | 'description' | 'body'

export type SearchWordCount = {
  /** The word as the visitor typed it (the first time it appears in the query). */
  word: string
  /** Occurrences in the entry's readable text: title (once), description and body. */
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

type Query = { textTokens: QueryToken[]; tagFilters: string[] }

function parseQuery(query: string): Query {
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

  return { textTokens, tagFilters }
}

/** Each distinct text word once, in the order it was typed, keeping the first typed form. */
function distinctTokens(textTokens: readonly QueryToken[]): QueryToken[] {
  const tokens: QueryToken[] = []
  const seen = new Set<string>()

  for (const token of textTokens) {
    if (seen.has(token.word)) continue

    seen.add(token.word)
    tokens.push(token)
  }

  return tokens
}

export function searchArticles(
  articles: Article[],
  query: string,
  options: { limit?: number } = {},
): SearchResult[] {
  const { textTokens, tagFilters } = parseQuery(query)

  // Every word is still required, duplicates included (as before); the breakdown lists each word once.
  const words = textTokens.map((token) => token.word)
  const distinctWords = distinctTokens(textTokens)

  if (words.length === 0 && tagFilters.length === 0) return []

  // Word counts are computed after slicing: a common word can match hundreds of articles, and only
  // the returned ones need the breakdown.
  const results: Array<Omit<SearchResult, 'wordCounts'>> = []

  for (const article of articles) {
    if (
      !tagFilters.every((tag) =>
        article.tags.some((own) => normalizeForSearch(own) === tag),
      )
    ) {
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

/**
 * The cleaned lines of an entry that contain at least one searched word: the description first (when
 * it matches), then the body in order; the title's own heading is not repeated (the result already
 * shows the title), and identical lines appear once. Tag-only matches have no lines.
 */
export function matchedLines(article: Article, query: string): string[] {
  const { textTokens } = parseQuery(query)
  const words = distinctTokens(textTokens).map((token) => token.word)

  if (words.length === 0) return []

  const entry = cleanEntry(article)
  const lines: string[] = []
  const seen = new Set<string>()

  const add = (line: string): void => {
    if (line === '') return

    const folded = normalizeForSearch(line)

    if (!words.some((word) => folded.includes(word))) return

    if (seen.has(folded)) return

    seen.add(folded)
    lines.push(line)
  }

  add(entry.description)

  for (const line of entry.bodyLines) add(line)

  return lines
}

/**
 * The preview lines of one result: up to `limit` (four), making sure every searched word that has a
 * line is represented — first the first line of each word, then the earliest remaining lines — and
 * keeping the document order. The rest is what the result's "Show more" reveals.
 */
export function selectLines(
  lines: readonly string[],
  query: string,
  limit = 4,
): string[] {
  if (lines.length <= limit) return [...lines]

  const words = distinctTokens(parseQuery(query).textTokens).map(
    (token) => token.word,
  )
  const chosen = new Set<number>()

  for (const word of words) {
    if (chosen.size >= limit) break

    const index = lines.findIndex(
      (line, at) =>
        !chosen.has(at) && normalizeForSearch(line).includes(word),
    )

    if (index !== -1) chosen.add(index)
  }

  for (let at = 0; at < lines.length && chosen.size < limit; at += 1) {
    if (!chosen.has(at)) chosen.add(at)
  }

  return [...chosen].sort((left, right) => left - right).map((at) => lines[at])
}

type CleanEntry = {
  /** The cleaned title (counted once; the body's matching H1 is not repeated). */
  title: string
  /** The cleaned description, one line; '' when there is none. */
  description: string
  /** The cleaned body lines in order, without the title's own level-one heading. */
  bodyLines: string[]
  /** Normalised versions used for matching and counting. */
  folded: { title: string; description: string; body: string }
}

const cleanCache = new WeakMap<
  Article,
  { body: string; title: string; description: string; entry: CleanEntry }
>()

/** Cleaning is cached per article; `loadAllBodies` fills `article.body` in place, so it is checked. */
function cleanEntry(article: Article): CleanEntry {
  const description = article.description ?? ''
  const cached = cleanCache.get(article)

  if (
    cached !== undefined &&
    cached.body === article.body &&
    cached.title === article.title &&
    cached.description === description
  ) {
    return cached.entry
  }

  const title = cleanInline(article.title)
  const cleanedDescription = cleanInline(description)
  const bodyLines = cleanBodyLines(article.body, title)
  const entry: CleanEntry = {
    title,
    description: cleanedDescription,
    bodyLines,
    folded: {
      title: normalizeForSearch(title),
      description: normalizeForSearch(cleanedDescription),
      body: normalizeForSearch(bodyLines.join('\n')),
    },
  }

  cleanCache.set(article, {
    body: article.body,
    title: article.title,
    description,
    entry,
  })

  return entry
}

function fieldsOf(article: Article): Array<[SearchField, string]> {
  const entry = cleanEntry(article)

  return [
    ['title', entry.folded.title],
    ['tag', normalizeForSearch(article.tags.join(' '))],
    ['description', entry.folded.description],
    ['body', entry.folded.body],
  ]
}

/** Counts readable-text occurrences and containing tags for one normalised word. */
function countWord(
  article: Article,
  word: string,
): { text: number; tags: number } {
  const entry = cleanEntry(article)
  const text =
    countInText(entry.folded.title, word) +
    countInText(entry.folded.description, word) +
    countInText(entry.folded.body, word)

  const tags = article.tags.filter((tag) =>
    normalizeForSearch(tag).includes(word),
  ).length

  return { text, tags }
}

/** Non-overlapping occurrences of `word` in an already folded text. */
function countInText(text: string, word: string): number {
  let count = 0
  let from = 0

  for (;;) {
    const at = text.indexOf(word, from)

    if (at === -1) break

    count += 1
    from = at + word.length
  }

  return count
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

/* ── Readable text ───────────────────────────────────────────────────────────
   The cleaning that makes search, counts and preview lines agree: what is left is what the reader
   sees on the page, not URLs, image targets or Markdown punctuation. */

const FENCE_LINE = /^\s*(`{3,}|~{3,})/
const HEADING_LINE = /^(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/
const LIST_MARKER = /^\s*(?:[-*+]|\d+[.)])\s+/
const TASK_MARKER = /^\[[ xX]\]\s+/
const HORIZONTAL_RULE = /^\s*(?:(?:-\s*){3,}|(?:\*\s*){3,}|(?:_\s*){3,})$/
const TABLE_SEPARATOR_CELL = /^:?-{2,}:?$/
const REFERENCE_DEFINITION = /^\s*\[[^\]]+\]:\s+\S+/
const URL_ONLY = /^(?:https?:\/\/|mailto:)\S+$/i
const HAS_WORD = /[\p{L}\p{N}]/u

/** Inline Markdown → the words a reader sees. Image targets and link URLs are dropped. */
function cleanInline(text: string): string {
  return (
    text
      // HTML comments and tags (also removes autolinks such as <https://…>).
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\/?[a-zA-Z][^>]*>/g, '')
      // Images and their targets go away; links keep their visible label.
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
      // Inline code loses the backticks, code blocks are handled separately.
      .replace(/`+([^`]*)`+/g, '$1')
      // Strong and emphasis markers.
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/(^|[^\w*])\*([^*\n]+)\*(?!\w)/g, '$1$2')
      .replace(/(^|[^\w_])_([^_\n]+)_(?!\w)/g, '$1$2')
      // Escaped punctuation shows the punctuation.
      .replace(/\\([\\`*_{}[\]()#+\-.!>|~])/g, '$1')
      // Bare URLs are addresses, not prose: the words inside a URL are not what a reader wrote.
      .replace(/\bhttps?:\/\/[^\s)]+/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
  )
}

function readable(text: string): boolean {
  return text !== '' && HAS_WORD.test(text) && !URL_ONLY.test(text)
}

/**
 * The body as readable lines: fenced code is kept verbatim (its lines are content), everything else
 * is reduced to prose; the first level-one heading is dropped when it is the title the result already
 * shows.
 */
function cleanBodyLines(body: string, title: string): string[] {
  const lines: string[] = []
  const titleFolded = normalizeForSearch(cleanInline(title))
  let fence: string | null = null
  let skippedTitleHeading = false

  for (const raw of body.split('\n')) {
    const fenceMatch = FENCE_LINE.exec(raw)

    if (fenceMatch !== null) {
      const marker = fenceMatch[1][0]

      if (fence === null) fence = marker
      else if (marker === fence) fence = null
      continue
    }

    if (fence !== null) {
      const code = raw.trim()

      if (code !== '') lines.push(code)
      continue
    }

    let line = raw.trim()

    if (
      line === '' ||
      HORIZONTAL_RULE.test(line) ||
      REFERENCE_DEFINITION.test(line)
    ) {
      continue
    }

    while (line.startsWith('>')) line = line.replace(/^>\s?/, '').trim()

    if (line === '') continue

    const heading = HEADING_LINE.exec(line)

    if (heading !== null) {
      const text = cleanInline(heading[2])

      if (
        heading[1] === '#' &&
        !skippedTitleHeading &&
        normalizeForSearch(text) === titleFolded
      ) {
        skippedTitleHeading = true
        continue
      }

      if (readable(text)) lines.push(text)
      continue
    }

    if (line.startsWith('|')) {
      const cells = line
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cleanInline(cell))

      if (
        cells.every(
          (cell) => cell === '' || TABLE_SEPARATOR_CELL.test(cell),
        )
      ) {
        continue
      }

      const text = cells.filter((cell) => cell !== '').join(' · ')

      if (readable(text)) lines.push(text)
      continue
    }

    line = line.replace(LIST_MARKER, '').replace(TASK_MARKER, '')

    const text = cleanInline(line)

    if (readable(text)) lines.push(text)
  }

  return lines
}
