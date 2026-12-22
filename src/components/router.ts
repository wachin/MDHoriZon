import { useSyncExternalStore } from 'react'

/**
 * The smallest router that can do the job: the pathname is the state, `pushState` is navigation, and
 * the browser's back/forward buttons are the `popstate` event.
 *
 * There is no route table here; a pathname is resolved to an article by `resolveRoute`, which knows
 * nothing about React. Keeping the two apart is what lets the URL rules be tested as strings and the
 * history handling be a dozen lines.
 */
const listeners = new Set<() => void>()

function notify(): void {
  for (const listener of listeners) listener()
}

/** The pathname the browser is showing, trailing slash included. */
export function currentPathname(): string {
  return window.location.pathname
}

/** Moves to another path inside the application without reloading the page. */
export function navigate(href: string): void {
  if (typeof window === 'undefined') return
  if (window.location.pathname === href) return

  window.history.pushState(null, '', href)
  notify()
}

/** Subscribes to navigation: our own pushes and the browser's back/forward. */
export function subscribeToNavigation(listener: () => void): () => void {
  const onPopState = (): void => listener()

  listeners.add(listener)
  window.addEventListener('popstate', onPopState)

  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', onPopState)
  }
}

export function usePathname(initial?: string): string {
  return useSyncExternalStore(
    subscribeToNavigation,
    currentPathname,
    () => initial ?? '/',
  )
}

/** The query string, so the search screen can keep its query in the address (shareable, reflexive). */
export function currentSearch(): string {
  return window.location.search
}

export function useSearch(): string {
  return useSyncExternalStore(subscribeToNavigation, currentSearch, () => '')
}
