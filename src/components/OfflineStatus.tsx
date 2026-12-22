import { useEffect, useState } from 'react'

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
export function OfflineStatus() {
  const [online, setOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  )

  useEffect(() => {
    const update = (): void => setOnline(navigator.onLine)

    window.addEventListener('online', update)
    window.addEventListener('offline', update)

    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  if (online) return null

  return (
    <p className="offline-status" role="status">
      Offline — showing the saved copy
    </p>
  )
}
