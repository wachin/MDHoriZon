import { renderToString } from 'react-dom/server'
import App from './App'
import {
  articleHead,
  defaultOrigins,
  indexHead,
  notFoundHead,
} from './seo/head'
import type { PageHead } from './seo/head'
import { loadBundledContent } from './core/content/bundled'
import { articleHref, buildRoutes, resolveRoute } from './core/content/urls'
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

/** Every pathname the site publishes, including the deployment base. */
export function publishedPaths(): string[] {
  return [
    base,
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
      head: notFoundHead(origins),
      dataPathname: pathname,
    }
  }

  return {
    html,
    head: indexHead(origins),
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
  articles: Array<Pick<Article, 'id' | 'path' | 'date'>>
} {
  return {
    base,
    origin: origins.origin,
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
