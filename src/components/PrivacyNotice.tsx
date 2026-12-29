import { useSyncExternalStore } from 'react'
import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languagePrivacyPath } from '../i18n/language'

/** Set once the visitor closes the notice so it is not shown on every visit. */
export const NOTICE_STORAGE_KEY = 'mdhorizon:notice-accepted'

const listeners = new Set<() => void>()

/**
 * Whether the notice was already dismissed. Used when the browser blocks storage (private mode with
 * storage disabled, a full quota): the button still closes it for this visit, and the next visit
 * shows it again — the same trade-off as a notice that was never stored.
 */
let fallbackAccepted = false

function isAccepted(): boolean {
  try {
    return localStorage.getItem(NOTICE_STORAGE_KEY) === '1'
  } catch {
    return fallbackAccepted
  }
}

function accept(): void {
  try {
    localStorage.setItem(NOTICE_STORAGE_KEY, '1')
  } catch {
    fallbackAccepted = true
  }

  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

/** The server snapshot hides the notice: `localStorage` does not exist while pages are prerendered. */
function serverAccepted(): boolean {
  return true
}

/**
 * The first-visit privacy notice, the same system strings-of-heaven uses: a small card fixed at the
 * bottom of the page with the explanation, a "More information" link to the privacy page and a
 * button. It asks for no consent — the site sets no cookies of its own and only keeps what the
 * visitor asks for (theme, reading progress, offline content) — so there is no "reject" option; it
 * just informs and can be dismissed.
 *
 * The dismissal lives in `localStorage`, read through `useSyncExternalStore` with a server snapshot
 * that hides the card: the prerendered HTML therefore carries no notice, a visitor who already
 * dismissed it never sees it, and a first visit shows it as soon as the page hydrates. The privacy
 * page itself does not render it (see `App.tsx`); the visitor reads the policy instead of being
 * covered by the card.
 */
export function PrivacyNotice({ base }: { base: string }) {
  const language = useLanguage()
  const t = useText()
  const accepted = useSyncExternalStore(subscribe, isAccepted, serverAccepted)

  if (accepted) return null

  return (
    <div role="region" aria-label={t('noticeLabel')} className="privacy-notice">
      <h2 className="privacy-notice-title">{t('privacyLink')}</h2>
      <div className="privacy-notice-body">
        <p className="privacy-notice-text">
          {t('noticeText')}{' '}
          <AppLink
            className="privacy-notice-link"
            href={languagePrivacyPath(language, base)}
          >
            {t('noticeMore')}
          </AppLink>
        </p>
        <button type="button" className="privacy-notice-ok" onClick={accept}>
          {t('noticeOk')}
        </button>
      </div>
    </div>
  )
}
