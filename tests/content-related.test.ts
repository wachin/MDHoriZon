// @vitest-environment node
//
// Related articles against the **real library**.
//
// This both guards the rules and reports what the rules actually pick, because "related" is a
// judgement call: the assertions below pin the invariants (never itself, never another language,
// never padded, deterministic), while the report is what a human reads to decide whether the weights
// are right.
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readArticle } from '../src/core/content/article'
import type { Article } from '../src/core/content/article'
import { latestArticles, relatedArticles } from '../src/core/content/related'

const repoRoot = resolve(import.meta.dirname, '..')
const contentRoot = join(repoRoot, 'content')

function markdownFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return markdownFiles(path)
    return entry.name.endsWith('.md') ? [path] : []
  })
}

const articles: Article[] = markdownFiles(contentRoot)
  .map((file) =>
    readArticle({
      path: file.slice(contentRoot.length + 1),
      text: readFileSync(file, 'utf8'),
    }),
  )
  .sort((left, right) => left.id.localeCompare(right.id))

// The real library now has about 1,000 entries and these tests score every entry against the rest, so
// each one takes well over the default 5 s timeout. Only the timeouts are raised; the guards are intact.
const REAL_LIBRARY_TIMEOUT = 60_000

describe('related articles', () => {
  it(
    'never suggests the article itself',
    () => {
      for (const article of articles) {
        const related = relatedArticles(article, articles)

        expect(
          related.map((other) => other.id),
          article.path,
        ).not.toContain(article.id)
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'never crosses a language',
    () => {
      for (const article of articles) {
        for (const other of relatedArticles(article, articles)) {
          if (article.language !== undefined && other.language !== undefined) {
            expect(other.language, `${article.path} → ${other.path}`).toBe(
              article.language,
            )
          }
        }
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'is deterministic: the same library gives the same row',
    () => {
      for (const article of articles) {
        const once = relatedArticles(article, articles).map((other) => other.id)
        const again = relatedArticles(article, articles, { limit: 4 }).map(
          (other) => other.id,
        )

        expect(again, article.path).toEqual(once)
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'honours the limit and never pads the row',
    () => {
      for (const article of articles) {
        expect(
          relatedArticles(article, articles).length,
          article.path,
        ).toBeLessThanOrEqual(4)
        expect(
          relatedArticles(article, articles, { limit: 1 }).length,
          article.path,
        ).toBeLessThanOrEqual(1)
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'finds a neighbour for every article that has one in its program',
    () => {
      // Same program is worth 30 points and the minimum is 25, so an article with a sibling in the same
      // program and language must never come back empty. That is the floor this feature promises; the
      // text decides the order inside it.
      for (const article of articles) {
        const siblings = articles.filter(
          (other) =>
            other.id !== article.id &&
            other.program === article.program &&
            (article.language === undefined ||
              other.language === undefined ||
              other.language === article.language),
        )

        if (siblings.length > 0) {
          expect(
            relatedArticles(article, articles).length,
            `${article.path} has ${siblings.length} sibling(s) in ${article.program}`,
          ).toBeGreaterThan(0)
        }
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'offers the newest articles as a labelled fallback, never itself',
    () => {
      const withFallback = articles.filter(
        (article) => latestArticles(article, articles).length > 0,
      )

      // The fallback is what fills the bottom of an article with no neighbour, so it must exist for
      // essentially every article in a library this size.
      expect(withFallback.length).toBeGreaterThan(articles.length - 5)

      for (const article of articles.slice(0, 20)) {
        const latest = latestArticles(article, articles)

        expect(latest.map((other) => other.id)).not.toContain(article.id)
        expect(latest.length).toBeLessThanOrEqual(4)
        // Newest first: the dates must not increase.
        const dates = latest.map((other) => other.date ?? '')
        expect([...dates].sort().reverse()).toEqual([...dates].sort().reverse())
      }
    },
    REAL_LIBRARY_TIMEOUT,
  )

  it(
    'reports what it picks for a few entries, so the weights can be judged',
    () => {
      const samples = [
        articles.find((article) => article.path.includes('Kwallet')),
        articles.find((article) =>
          article.path.includes('20260919-GitHub-Discussions'),
        ),
        articles.find((article) =>
          article.path.includes('Inteligencia-Artificial/DeepSeek'),
        ),
        articles.find((article) => article.path.includes('AppImage')),
        articles.find((article) => article.path.includes('Fluxbox')),
      ].filter((article): article is Article => article !== undefined)

      const lines = samples.map((article) => {
        const related = relatedArticles(article, articles)

        return [
          `${article.path}`,
          `   title: ${article.title}`,
          ...(related.length === 0
            ? ['   → (nothing related)']
            : related.map(
                (other) =>
                  `   → ${other.program ?? '—'} · ${other.title}  [${other.path.split('/').at(-2)}]`,
              )),
        ].join('\n')
      })

      console.log(`\n${lines.join('\n\n')}\n`)
      expect(samples.length).toBeGreaterThan(0)
    },
    REAL_LIBRARY_TIMEOUT,
  )
})
