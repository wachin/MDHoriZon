import { renderToString } from 'react-dom/server'
import App from './App'
import {
  articleHead,
  defaultOrigins,
  indexHead,
  notFoundHead,
  privacyHead,
  searchHead,
} from './seo/head'
import type { PageHead } from './seo/head'
import { loadBundledContent } from './core/content/bundled'
import { articleHref, buildRoutes, resolveRoute } from './core/content/urls'
import {
  languageHomePath,
  languageOfPath,
  languagePrivacyPath,
} from './i18n/language'
import type { Article } from './core/content/article'

/**
 * The server entry: the same application components, rendered to an HTML string for the prerender.
 *
 * This is not a second renderer. It is `App` — the components, the router and the Markdown pipeline the
 * browser runs — called once per route at build time so a crawler (and a reader with JavaScript off)
 * receives the article in the HTML. The browser then hydrates the same markup.
 */
const base = import.meta.env.BASE_URL
const content = loadBundledContent()
const routes = buildRoutes(content.articles)
const origins = defaultOrigins(base, import.meta.env.VITE_SITE_ORIGIN)

export type Rendering = { html: string; head: PageHead; dataPathname: string }

/**
 * Every pathname the site publishes, including the deployment base: the root (which shows `/es/`
 * without being a page of its own), both language homes, and the articles at their existing URLs.
 */
export function publishedPaths(): string[] {
  return [
    base,
    languageHomePath('es', base),
    languageHomePath('en', base),
    `${base}privacy/`,
    languagePrivacyPath('es', base),
    languagePrivacyPath('en', base),
    ...content.articles.map((article) => articleHref(routes, article, base)),
  ]
}

export function render(pathname: string): Rendering {
  const route = resolveRoute(pathname, base, routes)
  const html = renderToString(<App initialPathname={pathname} />)

  if (route.kind === 'article') {
    const alternate = alternateOf(route.article)

    return {
      html,
      head: articleHead(route.article, origins, routes, alternate),
      dataPathname: pathname,
    }
  }

  if (route.kind === 'missing') {
    return {
      html,
      head: notFoundHead(origins, languageOfPath(pathname, base)),
      dataPathname: pathname,
    }
  }

  if (route.kind === 'search') {
    return {
      html,
      head: searchHead(origins, route.language),
      dataPathname: pathname,
    }
  }

  if (route.kind === 'privacy') {
    return {
      html,
      head: privacyHead(origins, route.language),
      dataPathname: pathname,
    }
  }

  return {
    html,
    head: indexHead(origins, route.language),
    dataPathname: pathname,
  }
}

function alternateOf(article: Article): Article | undefined {
  if (article.alternate === undefined) return undefined

  return content.articles.find(
    (candidate) => candidate.id === article.alternate,
  )
}

/** The site's own facts the prerender needs for the sitemap and robots.txt. */
export function siteInfo(): {
  base: string
  origin: string
  homes: string[]
  pages: string[]
  articles: Array<Pick<Article, 'id' | 'path' | 'date'>>
} {
  return {
    base,
    origin: origins.origin,
    homes: [languageHomePath('es', base), languageHomePath('en', base)],
    pages: [languagePrivacyPath('es', base), languagePrivacyPath('en', base)],
    articles: content.articles.map(({ id, path, date }) => ({
      id,
      path,
      date,
    })),
  }
}

export { articleHref, routes }
export { headToHtml } from './seo/head'
export { buildRobotsText, buildSitemap } from './seo/sitemap'
