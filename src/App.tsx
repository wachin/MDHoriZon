import { useEffect } from 'react'
import { ArticleIndex } from './components/ArticleIndex'
import { ArticleView } from './components/ArticleView'
import { HeaderSearch } from './components/HeaderSearch'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { NotFound } from './components/NotFound'
import { OfflineStatus } from './components/OfflineStatus'
import { Footer } from './components/Footer'
import { SiteTitle } from './components/SiteTitle'
import { PrivacyNotice } from './components/PrivacyNotice'
import { AdSenseScript } from './components/AdSenseScript'
import { PrivacyPage } from './components/PrivacyPage'
import { ReadingProgress } from './components/ReadingProgress'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { usePathname } from './components/router'
import { scrollToTop } from './core/navigation/scroll'
import { SearchView } from './components/SearchView'
import type { Article } from './core/content/article'
import { loadBundledContent } from './core/content/bundled'
import {
  buildRoutes,
  languageSwitchHref,
  resolveRoute,
} from './core/content/urls'
import type { Route } from './core/content/urls'
import {
  articlesInLanguage,
  languageHomePath,
  languageOfArticle,
  languageOfPath,
} from './i18n/language'
import type { Language } from './i18n/language'
import { LanguageProvider } from './i18n/provider'
import { useText } from './i18n/context'
import {
  applyHead,
  articleHead,
  privacyHead,
  defaultOrigins,
  indexHead,
  notFoundHead,
  searchHead,
} from './seo/head'

/**
 * The application: the shell, and whichever view the pathname names.
 *
 * The library is bundled into the build (Phase 10, source A): the manifest and the route table are
 * built once when the module loads, from the same content model everything else reads. The active
 * language is the one the URL names (Phase 24); every view receives only that language's articles.
 */
const base = import.meta.env.BASE_URL
const content = loadBundledContent()
const routes = buildRoutes(content.articles)
const origins = defaultOrigins(base, import.meta.env.VITE_SITE_ORIGIN)
const byId = new Map(content.articles.map((article) => [article.id, article]))

function languageOfRoute(route: Route, pathname: string): Language {
  if (route.kind === 'article') return languageOfArticle(route.article)
  if (
    route.kind === 'index' ||
    route.kind === 'search' ||
    route.kind === 'privacy'
  ) {
    return route.language
  }

  return languageOfPath(pathname, base)
}

/**
 * `initialPathname` is what the static page was rendered for. During hydration the browser reads it
 * from the root element, so the first client render matches the server's and the head is applied on
 * top of the one the static file already carries. Without it — in tests, or in a page rendered only
 * by the browser — the location is the truth.
 */
function App({ initialPathname }: { initialPathname?: string } = {}) {
  const pathname = usePathname(initialPathname)
  const route = resolveRoute(pathname, base, routes)
  const language = languageOfRoute(route, pathname)
  const articles = articlesInLanguage(content.articles, language)
  const alternate: Article | undefined =
    route.kind === 'article' && route.article.alternate !== undefined
      ? byId.get(route.article.alternate)
      : undefined

  useEffect(() => {
    applyHead(
      route.kind === 'article'
        ? articleHead(route.article, origins, routes, alternate)
        : route.kind === 'search'
          ? searchHead(origins, language)
          : route.kind === 'privacy'
            ? privacyHead(origins, language)
            : route.kind === 'index'
              ? indexHead(origins, language)
              : notFoundHead(origins, language),
    )
  }, [pathname, route, language, alternate])

  // A page opens at its top (Phase 7 — Navigation, "Scroll position handling"): the cookie notice's
  // "More information" link must show the privacy policy from its beginning even when the reader was
  // at the bottom of an article. Articles are the exception: ArticleView restores the reader's saved
  // position for that article — and the top when there is none — so this effect leaves them alone.
  useEffect(() => {
    if (route.kind === 'article') return
    scrollToTop()
  }, [pathname, route.kind])

  return (
    <LanguageProvider language={language}>
      <Shell
        route={route}
        language={language}
        articles={articles}
        otherHref={languageSwitchHref(route, language, alternate, routes, base)}
      />
    </LanguageProvider>
  )
}

function Shell({
  route,
  language,
  articles,
  otherHref,
}: {
  route: Route
  language: Language
  articles: Article[]
  otherHref: string
}) {
  const t = useText()

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('skipToContent')}
      </a>

      <ReadingProgress />

      <header className="page-header">
        <SiteTitle base={base} />
        <HeaderSearch
          key={language}
          articles={articles}
          routes={routes}
          base={base}
        />
        <div className="header-actions">
          <LanguageSwitcher
            language={language}
            otherHref={otherHref}
            currentHref={languageHomePath(language, base)}
          />
          <OfflineStatus />
          <ThemeSwitcher />
        </div>
      </header>

      <main id="main-content">
        {route.kind === 'index' && (
          <ArticleIndex articles={articles} routes={routes} base={base} />
        )}
        {route.kind === 'article' && (
          <ArticleView
            article={route.article}
            articles={articles}
            routes={routes}
            base={base}
          />
        )}
        {route.kind === 'search' && (
          <SearchView articles={articles} routes={routes} base={base} />
        )}
        {route.kind === 'privacy' && <PrivacyPage base={base} />}
        {route.kind === 'missing' && <NotFound base={base} />}
      </main>

      <Footer base={base} />

      <AdSenseScript />
      <PrivacyNotice base={base} autoOpen={route.kind !== 'privacy'} />
    </>
  )
}

export default App
