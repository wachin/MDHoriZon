import { useEffect } from 'react'
import { useConsent } from './useConsent'

/** The publisher ID of the AdSense account; the same value the head's AdSense script loads with. */
export const ADSENSE_CLIENT = 'ca-pub-4863216121197821'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

/**
 * The AdSense unit at the top of the index sidebar.
 *
 * A manual unit needs a slot ID from the AdSense account (`VITE_ADSENSE_SLOT`, set at build time). Until
 * that exists the component renders nothing — no empty box, no script side effects — so the site
 * verifies for AdSense without claiming a slot before one is created. Auto ads stay off: this is the
 * one place an ad is asked for.
 *
 * It also renders nothing until the visitor allows advertising in the consent panel: an `<ins>` unit
 * would ask AdSense for an ad, and the ad script itself is only loaded with that consent (`AdSenseScript`).
 */
export function AdSlot() {
  const { decision } = useConsent()
  const allowed = decision?.ads === true

  // A repository variable that is not set arrives as an empty string, not as `undefined`: an empty slot
  // must mean "no ad", never an <ins> with data-ad-slot="" — that is an invalid ad unit, and an ad
  // blocker hiding it would take the rest of its container (the tags) with it.
  const slot = (
    (import.meta.env.VITE_ADSENSE_SLOT as string | undefined) ?? ''
  ).trim()

  useEffect(() => {
    if (slot === '' || !allowed) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle ?? []).push({})
    } catch {
      // The AdSense script was blocked; the page keeps working without the ad.
    }
  }, [slot, allowed])

  if (slot === '' || !allowed) return null

  // The unit has a wrapper of its own: an ad blocker that hides the ad's container hides this and not
  // the tag cloud next to it.
  return (
    <div className="index-ad-slot">
      <ins
        className="adsbygoogle index-ad"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
