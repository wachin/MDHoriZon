import { useEffect } from 'react'
import { ADSENSE_CLIENT } from './AdSlot'
import { useConsent } from './useConsent'

/**
 * Loads Google AdSense only after the visitor consents to advertising.
 *
 * The script used to sit in `index.html`, so every page requested Google's advertising code (and
 * Google set its consent/measurement cookies) before the visitor had any say — which European
 * cookie rules do not allow for non-essential third-party storage. Now the HTML head has only a
 * small early check: it appends AdSense when a valid stored consent already allows ads (so the
 * script loads at the top of the page on later visits, as it used to), and nothing otherwise.
 * This component covers the rest: a choice that turns ads on reloads the page, and if the early
 * script could not run (for example in tests or with storage quirks) it injects AdSense as soon as
 * `mdhorizon:consent` allows advertising — never after a rejection or before a choice.
 *
 * In the EEA, Google's own consent message (Funding Choices) is loaded with this script and covers
 * Google's ad partners; before that message Google is not asked for ads by this site (the manual
 * slot in `AdSlot` is empty until a slot ID exists). See ADR 0030.
 */
/** The script tag, identified by its URL: AdSense warns about unknown attributes on its own tag. */
const ADSENSE_SCRIPT = 'script[src*="adsbygoogle.js"]'

export function AdSenseScript() {
  const { decision } = useConsent()
  const allowed = decision?.ads === true

  useEffect(() => {
    if (!allowed) return
    if (document.querySelector(ADSENSE_SCRIPT) !== null) return

    const script = document.createElement('script')
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
    script.async = true
    script.crossOrigin = 'anonymous'
    document.head.appendChild(script)
  }, [allowed])

  return null
}
