import { useEffect } from 'react'

/**
 * The document's title and description for the page that is showing.
 *
 * Until Phase 13 renders per-article HTML at build time this is all a search engine can see, but the
 * values are the same ones the static page will carry — setting them now keeps the two from disagreeing
 * later, and it makes a tab title read the article's name rather than the site's.
 */
export function usePageMeta(title: string, description?: string): void {
  useEffect(() => {
    document.title = title

    if (typeof document === 'undefined') return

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
  }, [title, description])
}
