import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languagePrivacyPath } from '../i18n/language'
import {
  closeConsent,
  openConsentSettings,
  reloadPageAfterConsentChange,
  saveConsentChoices,
  showConsentChoice,
} from '../core/consent/consent'
import type { ConsentChoices } from '../core/consent/consent'
import { useConsent } from './useConsent'

/**
 * The cookie and consent panel: what the site stores, who else may set cookies, and the choice.
 *
 * European rules (ePrivacy and the GDPR) require prior, informed, specific consent before loading
 * non-essential third-party cookies — Google AdSense and Disqus — and a way to refuse as easily as
 * to accept, to choose per purpose and to withdraw later. So this panel is a real consent manager,
 * not only a notice:
 *
 * - It opens on the first visit (and again after six months or when the policy version changes) and
 *   can be reopened at any time from "Cookie settings" in the footer.
 * - "Accept all" allows both third-party services; "Reject all" allows neither and loads nothing
 *   third-party; "Configure" opens the two per-service switches. No box is pre-ticked on a first
 *   visit; the site's own necessary storage is always on and says so.
 * - Nothing third-party is requested until the visitor accepts: AdSense's script is injected only
 *   with ads consent (see `AdSenseScript`), Disqus only with comments consent (see `Comments`).
 * - The choice (with its date) is kept in `mdhorizon:consent`; withdrawing a service reloads the
 *   page so the already-loaded scripts stop, and the cookie policy explains how to remove what they
 *   left behind.
 *
 * The look stays the large high-contrast panel the author asked for: title, thick black (white in
 * dark mode) border and title rule, 16 px text and large buttons. The panel is hidden from the
 * prerendered HTML and from the privacy page's first paint (the policy has to be readable); the
 * footer button, or "Configure", can still open it there.
 */
export function PrivacyNotice({
  base,
  autoOpen = true,
}: {
  base: string
  /** False on the privacy page: the policy is shown first, but "Cookie settings" can still open it. */
  autoOpen?: boolean
}) {
  const language = useLanguage()
  const t = useText()
  const { decision, panel } = useConsent()
  const settings = panel === 'settings'
  const visible = panel !== 'none' && (panel !== 'auto' || autoOpen)

  if (!visible) return null

  function apply(next: ConsentChoices): void {
    const previous = decision
    // Advertising turns on with a reload so AdSense loads at the top of the page (and Google's own
    // consent message can run); withdrawing anything reloads too, so loaded scripts stop. Accepting
    // comments only, or rejecting, needs no reload: `Comments` reacts to the store.
    const reload =
      (next.ads && previous?.ads !== true) ||
      (previous !== null &&
        ((previous.ads && !next.ads) || (previous.comments && !next.comments)))

    saveConsentChoices(next)

    if (reload) reloadPageAfterConsentChange()
  }

  return (
    <div role="region" aria-label={t('noticeLabel')} className="privacy-notice">
      <h2 className="privacy-notice-title">
        {settings ? t('consentSettingsTitle') : t('privacyLink')}
      </h2>

      {settings ? (
        <form
          className="privacy-notice-body privacy-notice-settings"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)

            apply({
              ads: data.get('ads') === 'on',
              comments: data.get('comments') === 'on',
            })
          }}
        >
          <p className="privacy-notice-text">{t('consentSettingsIntro')}</p>

          <fieldset className="consent-options">
            <legend className="consent-options-legend">
              {t('consentServices')}
            </legend>
            <label className="consent-option consent-option-fixed">
              <input type="checkbox" checked disabled readOnly />
              <span className="consent-option-label">
                <strong>{t('consentNecessaryTitle')}</strong>
                <span className="consent-option-description">
                  {t('consentNecessaryText')}
                </span>
              </span>
            </label>
            <label className="consent-option">
              <input
                type="checkbox"
                name="ads"
                defaultChecked={decision?.ads === true}
              />
              <span className="consent-option-label">
                <strong>{t('consentAdsTitle')}</strong>
                <span className="consent-option-description">
                  {t('consentAdsText')}
                </span>
              </span>
            </label>
            <label className="consent-option">
              <input
                type="checkbox"
                name="comments"
                defaultChecked={decision?.comments === true}
              />
              <span className="consent-option-label">
                <strong>{t('consentCommentsTitle')}</strong>
                <span className="consent-option-description">
                  {t('consentCommentsText')}
                </span>
              </span>
            </label>
          </fieldset>

          <p className="privacy-notice-text">
            <AppLink
              className="privacy-notice-link"
              href={languagePrivacyPath(language, base)}
            >
              {t('noticeMore')}
            </AppLink>
          </p>

          <div className="privacy-notice-actions">
            <button
              type="button"
              className="privacy-notice-button privacy-notice-secondary"
              onClick={() => apply({ ads: false, comments: false })}
            >
              {t('noticeRejectAll')}
            </button>
            <button
              type="button"
              className="privacy-notice-button privacy-notice-secondary"
              onClick={() => apply({ ads: true, comments: true })}
            >
              {t('noticeAcceptAll')}
            </button>
            <button
              type="submit"
              className="privacy-notice-button privacy-notice-ok"
            >
              {t('noticeSave')}
            </button>
            {decision === null ? (
              <button
                type="button"
                className="privacy-notice-config"
                onClick={showConsentChoice}
              >
                {t('noticeBack')}
              </button>
            ) : (
              <button
                type="button"
                className="privacy-notice-config"
                onClick={closeConsent}
              >
                {t('noticeCancel')}
              </button>
            )}
          </div>
        </form>
      ) : (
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
          <div className="privacy-notice-actions">
            <button
              type="button"
              className="privacy-notice-button privacy-notice-secondary"
              onClick={() => apply({ ads: false, comments: false })}
            >
              {t('noticeRejectAll')}
            </button>
            <button
              type="button"
              className="privacy-notice-button privacy-notice-ok"
              onClick={() => apply({ ads: true, comments: true })}
            >
              {t('noticeAcceptAll')}
            </button>
            <button
              type="button"
              className="privacy-notice-config"
              onClick={openConsentSettings}
            >
              {t('noticeConfigure')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
