import { useEffect } from 'react'
import { useLanguage, useText } from '../i18n/context'
import {
  openConsentSettings,
  saveConsentChoices,
} from '../core/consent/consent'
import { useConsent } from './useConsent'

declare global {
  interface Window {
    disqus_config?: (this: Record<string, unknown>) => void
    DISQUS?: {
      reset: (options: { reload: boolean; config: () => void }) => void
    }
  }
}

/**
 * Disqus comments, under the history of the site on every article (Phase 27).
 *
 * The embed script is third-party code: it is only requested when the deployment carries the Disqus
 * shortname (`VITE_DISQUS_SHORTNAME`, a repository variable), and it is loaded only after the visitor
 * allows comments in the cookie consent panel. Disqus sets its own cookies and those of its
 * advertising partners (LiveIntent, VigLink), so European rules require prior consent; without it the
 * reader sees an explanation and a button to allow comments (or to open the cookie settings) instead
 * of the embed. The script is loaded once — a client-side navigation to another article resets the
 * thread instead of adding a second script. Each thread is identified by the article's id and URL;
 * the interface language follows the active language.
 */
export function Comments({ identifier }: { identifier: string }) {
  const language = useLanguage()
  const t = useText()
  const { decision } = useConsent()
  const allowed = decision?.comments === true
  const shortname = (
    (import.meta.env.VITE_DISQUS_SHORTNAME as string | undefined) ?? ''
  ).trim()

  useEffect(() => {
    if (shortname === '' || !allowed) return

    const config = function (this: Record<string, unknown>): void {
      this.page = {
        url: window.location.href,
        identifier,
        title: document.title,
      }
      this.language = language
    }

    window.disqus_config = config

    if (window.DISQUS !== undefined) {
      window.DISQUS.reset({ reload: true, config })
      return
    }

    const script = document.createElement('script')
    script.src = `https://${shortname}.disqus.com/embed.js`
    script.setAttribute('data-timestamp', String(Date.now()))
    script.async = true
    document.body.appendChild(script)
  }, [identifier, language, shortname, allowed])

  if (shortname === '') return null

  if (!allowed) {
    return (
      <section className="comments comments-consent" aria-label={t('comments')}>
        <p>{t('commentsConsent')}</p>
        <div className="comments-consent-actions">
          <button
            type="button"
            className="comments-consent-button"
            onClick={() =>
              saveConsentChoices({
                ads: decision?.ads === true,
                comments: true,
              })
            }
          >
            {t('commentsEnable')}
          </button>
          <button
            type="button"
            className="comments-consent-link"
            onClick={openConsentSettings}
          >
            {t('cookieSettings')}
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="comments" aria-label={t('comments')}>
      <div id="disqus_thread" />
    </section>
  )
}
