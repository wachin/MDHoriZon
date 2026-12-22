import type { Article } from './article'
import { readArticle } from './article'
import type { ContentManifest } from './manifest'
import manifest from 'virtual:content-manifest'

/**
 * The library bundled into the application build (Phase 10, source A).
 *
 * Phase 14 moved the Markdown out of the entry chunk: the client build imports a metadata-only manifest
 * (title, description, tags, date, cover, path — no body), and a body is loaded when its article is
 * opened. The SSR build and dev/tests get the full manifest, so the prerendered page and the
 * prerenderer still render the whole document. See ADR 0016.
 */
let cached: ContentManifest | undefined

/** The manifest of the bundled library, built once per application run. */
export function loadBundledContent(): ContentManifest {
  if (cached !== undefined) return cached

  const loaded: ContentManifest = manifest
  cached = loaded

  return loaded
}

/** One raw-Markdown chunk per document: Vite splits `import.meta.glob` calls into separate modules. */
const loaders = import.meta.glob('../../../content/**/*.md', {
  query: '?raw',
  import: 'default',
})

const CONTENT_ROOT = /^\.\.\/\.\.\/\.\.\/content\//

function bodyOf(raw: string, path: string): string {
  return readArticle({ path, text: raw }).body
}

/**
 * Loads one article's Markdown into `article.body`. A no-op when the body is already there (dev, tests,
 * the SSR build), so callers can call it unconditionally before rendering.
 */
export async function loadArticleBody(article: Article): Promise<void> {
  if (article.body !== '') return

  const load = loaders[`../../../content/${article.path}`]

  if (load === undefined) return

  const raw = (await load()) as string
  article.body = bodyOf(raw, article.path)
}

let allBodies: Promise<void> | undefined

/**
 * Loads every body through one lazily-imported chunk of raw Markdown — for the search screen, where
 * the body text is part of the query. Not called at startup; only when search needs it.
 */
export function loadAllBodies(articles: Article[]): Promise<void> {
  if (articles.every((article) => article.body !== '')) return Promise.resolve()

  allBodies ??= import('virtual:content-bodies').then(({ bodies }) => {
    for (const article of articles) {
      if (article.body === '') article.body = bodyOf(bodies[article.path] ?? '', article.path)
    }
  })

  return allBodies
}

export { CONTENT_ROOT }
