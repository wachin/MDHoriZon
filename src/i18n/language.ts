/**
 * The active language is a property of the URL, not of the browser and not of anything stored:
 * `/es/…` is Spanish, `/en/…` is English, and `/` (and every path that does not name a language) is
 * Spanish. That is what makes a shared link show the same language to every reader.
 */
export type Language = 'es' | 'en'

export const LANGUAGES: readonly Language[] = ['es', 'en']
export const DEFAULT_LANGUAGE: Language = 'es'

export function isLanguage(value: string | undefined): value is Language {
  return value === 'es' || value === 'en'
}

/** The language a pathname names: its first segment when it is a language, Spanish otherwise. */
export function languageOfPath(pathname: string, base: string): Language {
  const root = base.endsWith('/') ? base : `${base}/`
  const rest = (
    pathname.startsWith(root) ? pathname.slice(root.length) : pathname
  )
    .replace(/^\/+/, '')
    .split('/')[0]

  return isLanguage(rest) ? rest : DEFAULT_LANGUAGE
}

export function languageOfArticle(article: { language?: string }): Language {
  return isLanguage(article.language) ? article.language : DEFAULT_LANGUAGE
}

export function otherLanguage(language: Language): Language {
  return language === 'es' ? 'en' : 'es'
}

/** Where a language's home lives, e.g. `/MDHoriZon/es/`. */
export function languageHomePath(language: Language, base: string): string {
  const root = base.endsWith('/') ? base : `${base}/`

  return `${root}${language}/`
}

/** One language's articles, in the order they were given. */
export function articlesInLanguage<T extends { language?: string }>(
  articles: readonly T[],
  language: Language,
): T[] {
  return articles.filter((article) => languageOfArticle(article) === language)
}

/** Where the search screen of a language lives, e.g. `/MDHoriZon/en/search/`. */
export function languageSearchPath(language: Language, base: string): string {
  return `${languageHomePath(language, base)}search/`
}

/** The list of articles carrying a tag: the language's search screen with `?tag=`. */
export function tagSearchHref(
  language: Language,
  base: string,
  tag: string,
): string {
  return `${languageSearchPath(language, base)}?tag=${encodeURIComponent(tag)}`
}

/** Where the privacy and cookies page of a language lives, e.g. `/MDHoriZon/en/privacy/`. */
export function languagePrivacyPath(language: Language, base: string): string {
  return `${languageHomePath(language, base)}privacy/`
}
