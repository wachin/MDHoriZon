import { AppLink } from './components/AppLink'
import { ArticleIndex } from './components/ArticleIndex'
import { ArticleView } from './components/ArticleView'
import { NotFound } from './components/NotFound'
import { OfflineStatus } from './components/OfflineStatus'
import { ReadingProgress } from './components/ReadingProgress'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { usePathname } from './components/router'
import { usePageMeta } from './components/usePageMeta'
import { loadBundledContent } from './core/content/bundled'
import { buildRoutes, resolveRoute } from './core/content/urls'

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

function App() {
  const pathname = usePathname()
  const route = resolveRoute(pathname, base, routes)

  usePageMeta(
    route.kind === 'article'
      ? `${route.article.title} — MDHoriZon`
      : route.kind === 'index'
        ? 'MDHoriZon'
        : 'Not found — MDHoriZon',
    route.kind === 'article' ? route.article.description : undefined,
    route.kind === 'article' ? route.article.language : undefined,
  )

  return (
    <main>
      <ReadingProgress />

      <header className="page-header">
        <div className="site-title">
          <AppLink href={base}>MDHoriZon</AppLink>
        </div>
        <div className="header-actions">
          <OfflineStatus />
          <ThemeSwitcher />
        </div>
      </header>

      {route.kind === 'index' && (
        <ArticleIndex articles={content.articles} routes={routes} base={base} />
      )}
      {route.kind === 'article' && (
        <ArticleView
          article={route.article}
          articles={content.articles}
          routes={routes}
          base={base}
        />
      )}
      {route.kind === 'missing' && <NotFound base={base} />}
    </main>
  )
}

export default App
