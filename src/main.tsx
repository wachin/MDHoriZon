import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { initialiseTheme } from './core/theme/store'
// The visual system first: every other stylesheet consumes its variables.
import './styles/theme.css'
// KaTeX ships its own stylesheet *and* its own web fonts. Without this import the maths renders as
// unstyled positioning markup. It is imported at the application entry, not from the rendering core,
// so that the core keeps no side-effectful imports of its own.
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App.tsx'
import { registerServiceWorker } from './pwa/register'
import { loadBundledContent, loadArticleBody } from './core/content/bundled'
import { buildRoutes, resolveRoute } from './core/content/urls'
import { historyArticle } from './core/content/history'
import { languageOfArticle } from './i18n/language'

// Before the first render: the theme is an attribute on `<html>`, so resolving it inside a component
// would paint the wrong one for a frame.
initialiseTheme()

const container = document.getElementById('root')!
// The build prerenders each page: its root carries the pathname it was rendered for, so hydration
// starts from the same route. A page without it (dev, tests) is rendered from scratch.
const initialPathname = container.dataset.pathname

/**
 * Phase 14: the Markdown body of an article is its own on-demand chunk. The static page was rendered
 * with the body, so hydration must have it too — load it before the first render rather than let the
 * hydrated tree disagree with the HTML. Other routes need no body.
 */
async function start(): Promise<void> {
  if (initialPathname !== undefined) {
    const content = loadBundledContent()
    const route = resolveRoute(
      initialPathname,
      import.meta.env.BASE_URL,
      buildRoutes(content.articles),
    )

    if (route.kind === 'article') {
      await loadArticleBody(route.article)

      // The history shown under every article is another article's body: load it too, so the hydrated
      // page keeps the block the prerender wrote.
      const history = historyArticle(
        content.articles,
        languageOfArticle(route.article),
      )

      if (history !== undefined && history.id !== route.article.id) {
        await loadArticleBody(history)
      }
    }
  }

  const app = (
    <StrictMode>
      <App initialPathname={initialPathname} />
    </StrictMode>
  )

  if (container.hasChildNodes()) hydrateRoot(container, app)
  else createRoot(container).render(app)

  // After the first render: registering earlier would compete with the assets this page is loading.
  registerServiceWorker()
}

void start()
