/**
 * The visitor's cookie and third-party consent, kept in this browser and nowhere else.
 *
 * European rules (the ePrivacy Directive as each country applies it, and the GDPR) require prior,
 * informed, specific consent before storing or reading non-essential information on a visitor's
 * device — which includes third-party cookies and local storage, not only ours. MDHoriZon's own
 * storage (theme, reading progress, offline cache, this decision) is necessary to provide the
 * service the visitor asked for; Google AdSense and Disqus are not, so they are loaded **only**
 * after the visitor allows them. Nothing third-party is requested before that choice.
 *
 * The decision is stored as JSON under `mdhorizon:consent` with the date it was made. It is trusted
 * for six months, then the visitor is asked again, and it can be changed at any time through
 * "Cookie settings" in the footer. If the browser blocks storage the choice still applies to the
 * current page view, so the banner can be closed and no third-party script loads when rejected.
 *
 * A tiny external store over `localStorage`, so React subscribes through `useSyncExternalStore`
 * (the same shape as the reading state, ADR 0029/0030).
 */
export const CONSENT_STORAGE_KEY = 'mdhorizon:consent'
/** Bump when the categories or the wording change enough to ask again. */
export const CONSENT_VERSION = 1
/** How long a choice is trusted before the visitor is asked again: six months. */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000

export type ConsentChoices = {
  /** Google AdSense (advertising cookies and measurement). */
  ads: boolean
  /** Disqus (comments and the tracking cookies of its partners). */
  comments: boolean
}

export type ConsentDecision = ConsentChoices & {
  version: number
  /** Always true: the site's own necessary storage cannot be switched off. */
  necessary: true
  /** Milliseconds since the epoch, when the visitor made the choice. */
  decidedAt: number
}

/** Which face of the panel is on screen; `auto` is the first-visit prompt. */
export type ConsentPanel = 'auto' | 'choice' | 'settings' | 'none'

export type ConsentState = {
  decision: ConsentDecision | null
  panel: ConsentPanel
}

/** The snapshot the server (and the first hydration render) sees: nothing asked, nothing loaded. */
export const SERVER_CONSENT_STATE: ConsentState = {
  decision: null,
  panel: 'none',
}

const listeners = new Set<() => void>()
let cache: ConsentState | undefined
/** Used when storage is blocked: the choice holds for this page view and is not remembered. */
let fallback: ConsentDecision | null = null

function readDecision(): ConsentDecision | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)

    if (raw === null) return fallback

    const parsed: unknown = JSON.parse(raw)

    if (typeof parsed !== 'object' || parsed === null) return null

    const value = parsed as Partial<ConsentDecision>
    const now = Date.now()

    if (value.version !== CONSENT_VERSION) return null
    if (
      typeof value.decidedAt !== 'number' ||
      !Number.isFinite(value.decidedAt)
    ) {
      return null
    }
    // Expired, or dated in the future (a clock that moved backwards is not trusted).
    if (
      now - value.decidedAt > CONSENT_MAX_AGE_MS ||
      value.decidedAt > now + 60_000
    ) {
      return null
    }

    return {
      version: CONSENT_VERSION,
      necessary: true,
      ads: value.ads === true,
      comments: value.comments === true,
      decidedAt: value.decidedAt,
    }
  } catch {
    return fallback
  }
}

function computeState(): ConsentState {
  const decision = readDecision()

  return { decision, panel: decision === null ? 'auto' : 'none' }
}

function notify(): void {
  for (const listener of [...listeners]) listener()
}

function setState(next: ConsentState): void {
  cache = next
  notify()
}

/** The current state; `useSyncExternalStore` reads it through `useConsent`. */
export function currentConsentState(): ConsentState {
  cache ??= computeState()
  return cache
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function writeDecision(choices: ConsentChoices): void {
  const decision: ConsentDecision = {
    version: CONSENT_VERSION,
    necessary: true,
    ads: choices.ads === true,
    comments: choices.comments === true,
    decidedAt: Date.now(),
  }

  fallback = decision

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(decision))
  } catch {
    // Private mode or a full quota: the choice holds for this page view only.
  }

  setState({ decision, panel: 'none' })
}

/** "Accept all": advertising and comments. */
export function acceptAllConsent(): void {
  writeDecision({ ads: true, comments: true })
}

/** "Reject all": only the site's own necessary storage remains. */
export function rejectAllConsent(): void {
  writeDecision({ ads: false, comments: false })
}

/** Save the checkboxes of the settings view. */
export function saveConsentChoices(choices: ConsentChoices): void {
  writeDecision(choices)
}

/** Open the panel from the footer: settings when a choice exists, the first prompt otherwise. */
export function openConsent(): void {
  const { decision } = currentConsentState()

  setState({ decision, panel: decision === null ? 'choice' : 'settings' })
}

/** Open the settings view (the "Configure" button, and the comments placeholder). */
export function openConsentSettings(): void {
  const { decision } = currentConsentState()

  setState({ decision, panel: 'settings' })
}

/** Go back from the settings to the first prompt (only meaningful before a choice exists). */
export function showConsentChoice(): void {
  const { decision } = currentConsentState()

  setState({ decision, panel: 'choice' })
}

/** Close the panel without changing anything; only possible once a choice exists. */
export function closeConsent(): void {
  const { decision } = currentConsentState()

  if (decision !== null) setState({ decision, panel: 'none' })
}

/**
 * Reload after changing a choice. Scripts that were already loaded (AdSense, the Disqus embed)
 * cannot be unloaded safely in place, so the page reloads and the new choice decides what loads;
 * this is how withdrawing consent takes effect immediately. A first choice does not need it: the
 * components that load the scripts react to the store.
 */
export function reloadPageAfterConsentChange(): void {
  window.location.reload()
}

/** For tests: forget the cached state and the storage-blocked fallback. */
export function resetConsentState(): void {
  fallback = null
  cache = undefined
  notify()
}
