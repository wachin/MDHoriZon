import { resolveAssetUrl } from '../assets/resolve-asset-url'
import {
  DEFAULT_LANGUAGE,
  isLanguage,
  languageHomePath,
  languagePrivacyPath,
  otherLanguage,
} from '../../i18n/language'
import type { Language } from '../../i18n/language'
import type { Article } from './article'
import { DEFAULT_COVER, DEFAULT_COVER_PATH, coverFor } from './defaults'

/**
 * The URL of an article: a real path, never a fragment (ADR 0011).
 *
 * The content model deliberately has no opinion about URLs — an identity (`id`) is not an address, and
 * the same library is served from a web host, a WebView and a local scheme. This module is the one
 * place that turns an identity into a path, and it is the only place a base path is involved.
 */

/** What the application is showing for the current pathname. */
export type Route =
  | { kind: 'index'; language: Language; root: boolean }
  | { kind: 'search'; language: Language }
  | { kind: 'privacy'; language: Language; root: boolean }
  | { kind: 'article'; article: Article }
  | { kind: 'missing' }

export type ContentRoutes = {
  /** URL path, relative to the base and without surrounding slashes, to its article. */
  byPath: Map<string, Article>
  /** Article id → its URL path. */
  pathOf: Map<string, string>
}

/**
 * A path segment that is safe to put in a URL: accent-free, lowercase, words joined by one hyphen.
 *
 * `20260414.2-Instalar` becomes `20260414-2-instalar`; `Añadir` becomes `anadir`. Collapse on purpose:
 * two sloppy spellings of the same folder should give the same clean address.
 */
export function slugOf(segment: string): string {
  return segment
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** The plain URL path of an article, before any collision handling. */
export function articlePath(article: Pick<Article, 'id'>): string {
  return article.id.split('/').map(slugOf).join('/')
}

/** FNV-1a, 32 bit. A fingerprint, not security: it tells two builds apart and nothing more. */
function shortHash(value: string): string {
  let hash = 0x811c9dc5

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }

  return hash.toString(16).padStart(8, '0')
}

/**
 * Every article's URL path, keyed both ways.
 *
 * Slugs are lossy — `Añadir` and `Anadir` collide — so a collision is detected and both articles keep a
 * suffix derived from their own id. Input order does not matter: the result is a function of the set of
 * articles, which is what keeps a link printed today pointing at the same article tomorrow.
 */
export function buildRoutes(articles: readonly Article[]): ContentRoutes {
  const sorted = [...articles].sort((left, right) => left.id.localeCompare(right.id))
  const counts = new Map<string, number>()

  for (const article of sorted) {
    const plain = articlePath(article)
    counts.set(plain, (counts.get(plain) ?? 0) + 1)
  }

  const byPath = new Map<string, Article>()
  const pathOf = new Map<string, string>()

  for (const article of sorted) {
    const plain = articlePath(article)
    const path =
      (counts.get(plain) ?? 0) > 1 ? `${plain}-${shortHash(article.id).slice(0, 6)}` : plain

    byPath.set(path, article)
    pathOf.set(article.id, path)
  }

  return { byPath, pathOf }
}

const withTrailingSlash = (base: string): string =>
  base.endsWith('/') ? base : `${base}/`

/** Where an article lives, as an `href`. */
export function articleHref(
  routes: ContentRoutes,
  article: Pick<Article, 'id'>,
  base: string,
): string {
  const path = routes.pathOf.get(article.id)

  return path === undefined ? withTrailingSlash(base) : `${withTrailingSlash(base)}${path}/`
}

/** Where a document lives, so its own relative assets resolve against it (ADR 0008). */
/**
 * The `href` the language selector needs for the *other* language: the article's translation when the
 * article declares one (`alternate`), the other language's home otherwise. An index or search page
 * goes to the other home too — that is what "the active language" means for a page without content.
 */
export function languageSwitchHref(
  route: Route,
  language: Language,
  alternate: Article | undefined,
  routes: ContentRoutes,
  base: string,
): string {
  if (route.kind === 'article' && alternate !== undefined) {
    return articleHref(routes, alternate, base)
  }

  if (route.kind === 'privacy') {
    return languagePrivacyPath(otherLanguage(language), base)
  }

  return languageHomePath(otherLanguage(language), base)
}

export function documentUrlOf(
  article: Pick<Article, 'path'>,
  base: string,
): string {
  return `${withTrailingSlash(base)}content/${article.path}`
}

/**
 * The image to show for an article, as a full URL.
 *
 * Three cases, and they resolve differently on purpose: the fallback cover is a file in `public/`; a
 * video's still is published by the video service and is already absolute; an image of the article's
 * own is written relative to the document and resolves against it.
 */
export function coverUrl(article: Article, base: string): string {
  const cover = coverFor(article)

  if (cover === DEFAULT_COVER) return `${withTrailingSlash(base)}${DEFAULT_COVER_PATH}`
  if (cover.thumbnail !== undefined) return cover.thumbnail

  return resolveAssetUrl(cover.src, documentUrlOf(article, base))
}

/** Which of the application's views a pathname names. */
export function resolveRoute(
  pathname: string,
  base: string,
  routes: ContentRoutes,
): Route {
  const root = withTrailingSlash(base)
  let rest = pathname

  if (rest.startsWith(root)) rest = rest.slice(root.length)
  else if (rest === root.slice(0, -1)) rest = ''

  rest = rest.replace(/^\/+/, '').replace(/\/+$/, '')

  if (rest === '') return { kind: 'index', language: DEFAULT_LANGUAGE, root: true }
  if (isLanguage(rest)) return { kind: 'index', language: rest, root: false }

  const search = /^(?:(es|en)\/)?search$/.exec(rest)

  if (search !== null) {
    return {
      kind: 'search',
      language: isLanguage(search[1]) ? search[1] : DEFAULT_LANGUAGE,
    }
  }

  const privacy = /^(?:(es|en)\/)?privacy$/.exec(rest)

  if (privacy !== null) {
    return {
      kind: 'privacy',
      language: isLanguage(privacy[1]) ? privacy[1] : DEFAULT_LANGUAGE,
      root: privacy[1] === undefined,
    }
  }

  const article = routes.byPath.get(rest)

  return article === undefined
    ? { kind: 'missing' }
    : { kind: 'article', article }
}
