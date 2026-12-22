import { useEffect } from 'react'

/**
 * The document's title and description for the page that is showing.
 *
 * Until Phase 12 renders per-article HTML at build time this is all a search engine can see, but the
 * values are the same ones the static page will carry — setting them now keeps the two from disagreeing
 * later, and it makes a tab title read the article's name rather than the site's.
 */
export function usePageMeta(
  title: string,
  description?: string,
  lang?: string,
): void {
  useEffect(() => {
    document.title = title

    if (typeof document === 'undefined') return

    // The shell is English; an article is not. Saying so is the one language signal a crawler and a
    // screen reader both read from a page (the static pages of Phase 12 will carry the same value).
    if (lang !== undefined) document.documentElement.lang = lang

    let meta = document.head.querySelector('meta[name="description"]')

    if (description === undefined) {
      meta?.remove()

      return
    }

    if (meta === null) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.append(meta)
    }

    meta.setAttribute('content', description)
  }, [title, description, lang])
}
