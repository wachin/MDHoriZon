/**
 * Registers the service worker, and only where a service worker makes sense.
 *
 * - **Production only.** In development the assets are not hashed and the shell is not a file to cache;
 *   a worker there would serve yesterday's bundle to today's edits.
 * - **Where the browser has one.** An older WebView without `navigator.serviceWorker` is still a working
 *   site — it simply reads online, and nothing here throws.
 * - **`updateViaCache: 'none'`** so the browser always revalidates `sw.js` itself against the server:
 *   a cached service worker script is how a site gets stuck on an old version.
 * - The page reloads once when a *new* worker takes control, so a returning reader is never left
 *   reading the copy that was cached last week. The first install also fires `controllerchange`, which
 *   is why `hadController` is checked first — otherwise every first visit would reload itself.
 */
let reloading = false

export function registerServiceWorker(): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return
  if (!import.meta.env.PROD) return

  const container = navigator.serviceWorker

  if (container === undefined) return

  const base = import.meta.env.BASE_URL
  const hadController = container.controller !== null

  container.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return

    reloading = true
    window.location.reload()
  })

  window.addEventListener('load', () => {
    container
      .register(`${base}sw.js`, { scope: base, updateViaCache: 'none' })
      .catch(() => {
        // A refused registration leaves a working online site; there is nothing to report.
      })
  })
}
