import type { Article } from '../core/content/article'
import { coverUrl, articleHref } from '../core/content/urls'
import {
  DEFAULT_LANGUAGE,
  languageHomePath,
  languagePrivacyPath,
  languageSearchPath,
} from '../i18n/language'
import type { Language } from '../i18n/language'
import { text } from '../i18n/texts'
import type { ContentRoutes } from '../core/content/urls'

export const SITE_NAME = 'MDHoriZon'
export const DEFAULT_ORIGIN = 'https://wachin.github.io'
export const SITE_DESCRIPTION =
  'A Markdown reading library: tutorials on Linux software and AI, read the same way on the web and in WebView.'

export type Origins = { base: string; origin: string }

export type HeadTag = { tag: 'meta' | 'link'; attrs: Record<string, string> }

/**
 * Everything a page tells a crawler about itself, in one object.
 *
 * Built once and used twice: the prerender writes it into a static HTML file, and the application
 * applies the same object when the reader navigates without a reload. One description of the page's
 * identity is the only way the static file and the client cannot disagree.
 */
export type PageHead = {
  title: string
  lang: string
  canonical: string
  tags: HeadTag[]
}

const withTrailingSlash = (base: string): string =>
  base.endsWith('/') ? base : `${base}/`

/** An absolute URL for a path that already includes the deployment base. */
export function absoluteUrl(origins: Origins, path: string): string {
  const base = withTrailingSlash(origins.base)
  const relative = path.startsWith(base)
    ? path
    : `${base}${path.replace(/^\/+/, '')}`

  return `${origins.origin.replace(/\/+$/, '')}${relative}`
}

export function defaultOrigins(
  base: string,
  origin: string | undefined,
): Origins {
  return {
    base,
    origin:
      (origin ?? '').trim() === '' ? DEFAULT_ORIGIN : (origin ?? '').trim(),
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function meta(
  property: string,
  content: string,
  kind: 'name' | 'property' = 'name',
): HeadTag {
  return { tag: 'meta', attrs: { [kind]: property, content } }
}

/** The `hreflang` set of a language-neutral page: both language paths, `x-default` to Spanish. */
function alternatesOf(
  origins: Origins,
  esPath: string,
  enPath: string,
): HeadTag[] {
  const es = absoluteUrl(origins, esPath)
  const en = absoluteUrl(origins, enPath)

  return [
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'es', href: es } },
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en', href: en } },
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: 'x-default', href: es },
    },
  ]
}

/** Both homes — the alternates of the homes, search, and not-found pages. */
function homeAlternates(origins: Origins): HeadTag[] {
  return alternatesOf(
    origins,
    languageHomePath('es', origins.base),
    languageHomePath('en', origins.base),
  )
}

function simplePageHead(
  origins: Origins,
  language: Language,
  path: string,
  title: string,
  description: string,
  alternates?: { es: string; en: string },
): PageHead {
  const canonical = absoluteUrl(origins, path)

  return {
    title,
    lang: language,
    canonical,
    tags: [
      meta('description', description),
      { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
      meta('og:title', title, 'property'),
      meta('og:description', description, 'property'),
      meta('og:type', 'website', 'property'),
      meta('og:url', canonical, 'property'),
      meta('og:site_name', SITE_NAME, 'property'),
      ...(alternates === undefined
        ? homeAlternates(origins)
        : alternatesOf(origins, alternates.es, alternates.en)),
    ],
  }
}

/**
 * A language's home. Its canonical is that home — which is also what `/` (the deployment root)
 * reports, even though `/` itself renders the same Spanish page without being a page of its own.
 */
export function indexHead(
  origins: Origins,
  language: Language = DEFAULT_LANGUAGE,
): PageHead {
  return simplePageHead(
    origins,
    language,
    languageHomePath(language, origins.base),
    text(language, 'homeTitle'),
    text(language, 'homeDescription'),
  )
}

export function searchHead(
  origins: Origins,
  language: Language = DEFAULT_LANGUAGE,
): PageHead {
  return simplePageHead(
    origins,
    language,
    languageSearchPath(language, origins.base),
    `${text(language, 'searchPageTitle')} — ${SITE_NAME}`,
    text(language, 'homeDescription'),
  )
}

export function privacyHead(
  origins: Origins,
  language: Language = DEFAULT_LANGUAGE,
): PageHead {
  return simplePageHead(
    origins,
    language,
    languagePrivacyPath(language, origins.base),
    `${text(language, 'privacyLink')} — ${SITE_NAME}`,
    text(language, 'privacyDescription'),
    {
      es: languagePrivacyPath('es', origins.base),
      en: languagePrivacyPath('en', origins.base),
    },
  )
}

export function notFoundHead(
  origins: Origins,
  language: Language = DEFAULT_LANGUAGE,
): PageHead {
  const title = `${text(language, 'notFoundPageTitle')} — ${SITE_NAME}`
  const canonical = absoluteUrl(
    origins,
    languageHomePath(language, origins.base),
  )

  return {
    title,
    lang: language,
    canonical: '',
    tags: [
      meta('description', text(language, 'notFoundDescription')),
      meta('robots', 'noindex'),
      meta('og:title', title, 'property'),
      meta('og:type', 'website', 'property'),
      meta('og:site_name', SITE_NAME, 'property'),
      meta('og:url', canonical, 'property'),
    ],
  }
}

export function articleHead(
  article: Article,
  origins: Origins,
  routes: ContentRoutes,
  alternate?: Article,
): PageHead {
  const path = articleHref(routes, article, origins.base)
  const canonical = absoluteUrl(origins, path)
  const lang = article.language ?? 'en'
  const cover = coverUrl(article, origins.base)
  const image = /^https?:\/\//i.test(cover)
    ? cover
    : absoluteUrl(origins, cover)
  const tags: HeadTag[] = []

  if (article.description !== undefined) {
    tags.push(meta('description', article.description))
  }

  tags.push(
    { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
    meta('og:title', article.title, 'property'),
    ...(article.description === undefined
      ? []
      : [meta('og:description', article.description, 'property')]),
    meta('og:type', 'article', 'property'),
    meta('og:url', canonical, 'property'),
    meta('og:site_name', SITE_NAME, 'property'),
    meta('og:image', image, 'property'),
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: lang, href: canonical },
    },
  )

  if (alternate !== undefined) {
    const alternatePath = articleHref(routes, alternate, origins.base)

    tags.push({
      tag: 'link',
      attrs: {
        rel: 'alternate',
        hreflang: alternate.language ?? lang,
        href: absoluteUrl(origins, alternatePath),
      },
    })
  }

  tags.push({
    tag: 'link',
    attrs: { rel: 'alternate', hreflang: 'x-default', href: canonical },
  })

  return { title: `${article.title} — ${SITE_NAME}`, lang, canonical, tags }
}

/** The head as HTML for a static page. Every attribute value is escaped. */
export function headToHtml(head: PageHead): string {
  const lines = head.tags.map(({ tag, attrs }) => {
    const attributes = Object.entries(attrs)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(' ')

    return `<${tag} ${attributes} />`
  })

  return lines.join('\n    ')
}

/**
 * Applies the head to the live document, for client-side navigation.
 *
 * Only the tags this module owns carry `data-managed-head`: the manifest link, the icons and the
 * theme-colour metas are the build's and must survive every navigation.
 */
export function applyHead(head: PageHead): void {
  if (typeof document === 'undefined') return

  document.title = head.title
  document.documentElement.lang = head.lang

  for (const node of document.head.querySelectorAll('[data-managed-head]'))
    node.remove()

  for (const { tag, attrs } of head.tags) {
    const element = document.createElement(tag)
    element.setAttribute('data-managed-head', '')

    for (const [name, value] of Object.entries(attrs))
      element.setAttribute(name, value)
    document.head.append(element)
  }
}
