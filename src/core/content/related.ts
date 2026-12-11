import type { Article } from './article'
import { visibleMarkdown } from './media'

export type RelatedOptions = {
  /** How many to return at most. Fewer is normal: nothing is padded to fill the row. */
  limit?: number
  /** Points a candidate needs before it counts as related at all. */
  minimumScore?: number
}

/**
 * What makes two articles related, and how much.
 *
 * Measured on the library this exists for: 56 programs, and **40 of them hold a single entry**, so
 * "same folder" alone would leave those articles with nothing to show. That is why the text counts
 * too — but the folder counts first, because two entries filed under the same program really are
 * about the same subject even when they share no words.
 */
const SAME_COLLECTION = 45
const SAME_PROGRAM = 30
const SHARED_TAG = 10
const MAX_TAG_POINTS = 30
/** Points the text can add. High enough that, inside a program, the closest text wins the row. */
const TEXT_POINTS = 60

const DEFAULT_LIMIT = 4
const DEFAULT_MINIMUM_SCORE = 25

/**
 * Words that say nothing about a subject, in the two languages the library is written in.
 *
 * A list, not a stemmer: a real stemmer would need a dependency, and the ranking does not need that
 * much precision to put the two KWallet articles next to each other.
 */
const STOP_WORDS = new Set(
  `a al algo algun alguna algunas alguno algunos ante antes aqui asi aun cada como con contra cual
  cuando de del desde donde dos el ella ellas ellos en entre era eran es esa esas ese eso esos esta
  estan estar estas este esto estos fue fueron ha habia han has hasta hay la las le les lo los mas me
  mi mis mucho muy nada ni no nos o os otra otro para pero poco por porque que quien se sea segun ser
  si sin sobre son su sus tal tambien tan tanto te ti tu tus un una unas uno unos vos y ya
  about after all also an and are as at be been before being but by can could do does for from had
  has have how if in into is it its just like make may more most much not now of on one only or other
  our out over same see should so some such than that the their them then there these they this
  those through to too under up very was we were what when where which while who why will with would
  you your`
    .split(/\s+/)
    .filter(Boolean),
)

/** A stable, accent-insensitive view of a word, so `canción` and `cancion` are the same token. */
function normalise(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function tokensOf(text: string): string[] {
  return normalise(text)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 4 && !STOP_WORDS.has(word))
}

const wordCache = new WeakMap<Article, Set<string>>()

/** The words that stand for an article: its title, its tags, and how it opens. */
function wordsOf(article: Article): Set<string> {
  const cached = wordCache.get(article)

  if (cached !== undefined) return cached

  const words = new Set([
    ...tokensOf(article.title),
    ...article.tags.flatMap((tag) => tokensOf(tag.replace(/-/g, ' '))),
    ...tokensOf(firstParagraph(article.body)),
  ])

  wordCache.set(article, words)

  return words
}

/** The first paragraph of prose, which is what a reader would call the summary. */
function firstParagraph(body: string): string {
  for (const block of visibleMarkdown(body).split(/\n[ \t]*\n/)) {
    const trimmed = block.trim()

    if (trimmed === '' || trimmed.startsWith('#')) continue
    if (/^[![|<`]/.test(trimmed)) continue
    if (trimmed.length >= 40) return trimmed
  }

  return ''
}

/** Two languages can be compared when at least one is unknown; two known, different ones cannot. */
function languagesMatch(left: Article, right: Article): boolean {
  if (left.language === undefined || right.language === undefined) return true

  return left.language === right.language
}

/**
 * Articles to show after this one, best first.
 *
 * Deterministic by construction: the same library always produces the same row, because ties are
 * broken by date, then title, then id — never by the order the files happened to be read.
 *
 * Nothing is invented to fill the row. An article with no plausible neighbour gets an empty list, and
 * the section is simply not rendered.
 */
export type RelatedCandidate = {
  article: Article
  /** Higher is closer. Same collection 45, same program 30, a shared tag 10, and the text up to 60. */
  score: number
}

/**
 * Every other article with its score, best first — the whole ranking, before the floor and the limit.
 *
 * Separate from `relatedArticles` so a caller can explain a choice, and so the floor can be argued
 * about with numbers instead of opinions.
 */
export function scoreRelated(
  article: Article,
  articles: readonly Article[],
): RelatedCandidate[] {
  const every = [article, ...articles.filter((candidate) => candidate.id !== article.id)]
  const words = new Map(every.map((entry) => [entry.id, wordsOf(entry)]))

  // Inverse document frequency over the library: a word that appears everywhere ("instalar") decides
  // less than one that appears in three articles ("kwallet").
  const documentFrequency = new Map<string, number>()
  for (const entry of every) {
    for (const word of words.get(entry.id) ?? []) {
      documentFrequency.set(word, (documentFrequency.get(word) ?? 0) + 1)
    }
  }

  const weight = (word: string): number =>
    Math.log(1 + every.length / (documentFrequency.get(word) ?? 1))

  /**
   * A subject term is a word this library does not use all the time: "kwallet", "fluxbox", "appimage",
   * "deepseek". Common words describe *how* an article is written ("instalar", "configurar"), subject
   * terms describe *what* it is about, and only the second kind can make two articles related.
   */
  const distinctive = Math.max(3, Math.round(every.length * 0.05))
  const isSubjectTerm = (word: string): boolean =>
    (documentFrequency.get(word) ?? 1) <= distinctive

  const own = [...(words.get(article.id) ?? new Set<string>())].filter(isSubjectTerm)
  const ownWeight = own.reduce((sum, word) => sum + weight(word), 0)

  /**
   * How much of *this* article's subject vocabulary the candidate shares.
   *
   * Deliberately asymmetric: the question is "does the other article cover this subject?", not "are
   * these two the same length". Dividing by the union — the symmetric measure — buries a real match in
   * a long article, which is exactly what the first version of this did.
   */
  function coverage(other: Set<string>): { shared: number; points: number } {
    if (own.length === 0) return { shared: 0, points: 0 }

    let shared = 0
    let sharedWeight = 0

    for (const word of own) {
      if (other.has(word)) {
        shared += 1
        sharedWeight += weight(word)
      }
    }

    // Measured: one shared subject word is a coincidence far more often than a relation — it put an
    // FFmulticonverter tutorial next to a KWallet one. Two are the smallest honest evidence.
    if (shared < 2) return { shared, points: 0 }

    return { shared, points: Math.round(TEXT_POINTS * (sharedWeight / ownWeight)) }
  }

  function scoreOf(candidate: Article): number {
    let score = 0

    if (candidate.collection === article.collection) {
      score += SAME_COLLECTION
    } else if (candidate.program !== undefined && candidate.program === article.program) {
      score += SAME_PROGRAM
    }

    const shared = article.tags.filter((tag) => candidate.tags.includes(tag))
    score += Math.min(shared.length * SHARED_TAG, MAX_TAG_POINTS)

    score += coverage(words.get(candidate.id) ?? new Set()).points

    return score
  }

  return every
    .filter(
      (candidate) =>
        candidate.id !== article.id &&
        !candidate.draft &&
        languagesMatch(article, candidate),
    )
    .map((candidate) => ({ article: candidate, score: scoreOf(candidate) }))
    .sort((left, right) => {
      if (right.score !== left.score) return right.score - left.score

      const byDate = (right.article.date ?? '').localeCompare(left.article.date ?? '')

      if (byDate !== 0) return byDate

      const byTitle = left.article.title.localeCompare(right.article.title, 'es')

      return byTitle !== 0 ? byTitle : left.article.id.localeCompare(right.article.id)
    })
}

/** The row an article gets: the ranking cut at the floor and the limit. */
export function relatedArticles(
  article: Article,
  articles: readonly Article[],
  options: RelatedOptions = {},
): Article[] {
  const limit = options.limit ?? DEFAULT_LIMIT
  const minimumScore = options.minimumScore ?? DEFAULT_MINIMUM_SCORE

  if (limit <= 0) return []

  return scoreRelated(article, articles)
    .filter((entry) => entry.score >= minimumScore)
    .slice(0, limit)
    .map((entry) => entry.article)
}

/**
 * The newest articles, for the bottom of a page where nothing is related.
 *
 * This exists because "related" has no answer for 42 of the 133 entries: they are the only one in
 * their programme and share no subject term with anything else. A viewer can still leave the reader
 * somewhere useful — but the caller must **label it as what it is**. Calling this row "Related" would
 * be a small lie repeated at the bottom of a third of the library.
 */
export function latestArticles(
  article: Article,
  articles: readonly Article[],
  options: { limit?: number } = {},
): Article[] {
  const limit = options.limit ?? DEFAULT_LIMIT

  if (limit <= 0) return []

  return articles
    .filter(
      (candidate) =>
        candidate.id !== article.id &&
        !candidate.draft &&
        languagesMatch(article, candidate),
    )
    .sort((left, right) => {
      const byDate = (right.date ?? '').localeCompare(left.date ?? '')

      if (byDate !== 0) return byDate

      const byTitle = left.title.localeCompare(right.title, 'es')

      return byTitle !== 0 ? byTitle : left.id.localeCompare(right.id)
    })
    .slice(0, limit)
}
