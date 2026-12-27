import { useSyncExternalStore } from 'react'
import { useText } from '../i18n/context'

/**
 * Says so when the device has no connection.
 *
 * Offline reading is what the service worker is for, so the honest thing to show is not a spinner but
 * a plain sentence: what the reader can still do. It is a `role="status"` region because the change
 * arrives without a click — announcing it is the point.
 *
 * Shown on the `offline`/`online` events rather than polled: the browser knows its connection state
 * better than a fetch timer does, and `navigator.onLine` is only wrong about a captive portal, which
 * is a degree of wrongness a reading page can live with.
 */
function subscribeToConnection(notify: () => void): () => void {
  window.addEventListener('online', notify)
  window.addEventListener('offline', notify)

  return () => {
    window.removeEventListener('online', notify)
    window.removeEventListener('offline', notify)
  }
}

export function OfflineStatus() {
  const t = useText()
  // The server snapshot is "online": during the prerender and during hydration the notice is absent,
  // so the static HTML and the first client render agree. (Node 21+ has a global `navigator` whose
  // `onLine` is undefined — reading it during the render made every prerendered page say "Offline".)
  const online = useSyncExternalStore(
    subscribeToConnection,
    () => navigator.onLine,
    () => true,
  )

  if (online) return null

  return (
    <p className="offline-status" role="status">
      {t('offlineNotice')}
    </p>
  )
}
