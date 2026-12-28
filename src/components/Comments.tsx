import { useEffect } from 'react'
import { useLanguage, useText } from '../i18n/context'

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
 * shortname (`VITE_DISQUS_SHORTNAME`, a repository variable), and is loaded once — a client-side
 * navigation to another article resets the thread instead of adding a second script. Each thread is
 * identified by the article's id and URL; the interface language follows the active language.
 */
export function Comments({ identifier }: { identifier: string }) {
  const language = useLanguage()
  const t = useText()
  const shortname = (
    (import.meta.env.VITE_DISQUS_SHORTNAME as string | undefined) ?? ''
  ).trim()

  useEffect(() => {
    if (shortname === '') return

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
  }, [identifier, language, shortname])

  if (shortname === '') return null

  return (
    <section className="comments" aria-label={t('comments')}>
      <div id="disqus_thread" />
    </section>
  )
}
