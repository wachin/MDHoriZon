import { AppLink } from './components/AppLink'
import { ArticleIndex } from './components/ArticleIndex'
import { ArticleView } from './components/ArticleView'
import { NotFound } from './components/NotFound'
import { OfflineStatus } from './components/OfflineStatus'
import { ReadingProgress } from './components/ReadingProgress'
import { HeaderSearch } from './components/HeaderSearch'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { usePathname } from './components/router'
import { SearchView } from './components/SearchView'
import { useEffect } from 'react'
import type { Article } from './core/content/article'
import { loadBundledContent } from './core/content/bundled'
import { buildRoutes, resolveRoute } from './core/content/urls'
import { applyHead, articleHead, defaultOrigins, indexHead } from './seo/head'

/**
 * The application: the shell, and whichever view the pathname names.
 *
 * The library is bundled into the build (Phase 10, source A): the manifest and the route table are
 * built once when the module loads, from the same content model everything else reads. A web-hosted
 * source can be added later without touching the views — all the shell needs is a manifest and a
 * route table.
 */
const base = import.meta.env.BASE_URL
const content = loadBundledContent()
const routes = buildRoutes(content.articles)
const origins = defaultOrigins(base, import.meta.env.VITE_SITE_ORIGIN)
const byId = new Map(content.articles.map((article) => [article.id, article]))

/**
 * `initialPathname` is what the static page was rendered for. During hydration the browser reads it
 * from the root element, so the first client render matches the server's and the head is applied on
 * top of the one the static file already carries. Without it — in tests, or in a page rendered only
 * by the browser — the location is the truth.
 */
function App({ initialPathname }: { initialPathname?: string } = {}) {
  const pathname = usePathname(initialPathname)
  const route = resolveRoute(pathname, base, routes)

  useEffect(() => {
    const alternate: Article | undefined =
      route.kind === 'article' && route.article.alternate !== undefined
        ? byId.get(route.article.alternate)
        : undefined

    applyHead(
      route.kind === 'article'
        ? articleHead(route.article, origins, routes, alternate)
        : indexHead(origins),
    )
  }, [pathname, route])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <ReadingProgress />

      <header className="page-header">
        <div className="site-title">
          <AppLink href={base}>MDHoriZon</AppLink>
        </div>
        <HeaderSearch articles={content.articles} routes={routes} base={base} />
        <div className="header-actions">
          <OfflineStatus />
          <ThemeSwitcher />
        </div>
      </header>

      <main id="main-content">
        {route.kind === 'index' && (
          <ArticleIndex
            articles={content.articles}
            routes={routes}
            base={base}
          />
        )}
        {route.kind === 'article' && (
          <ArticleView
            article={route.article}
            articles={content.articles}
            routes={routes}
            base={base}
          />
        )}
        {route.kind === 'search' && (
          <SearchView articles={content.articles} routes={routes} base={base} />
        )}
        {route.kind === 'missing' && <NotFound base={base} />}
      </main>
    </>
  )
}

export default App
