import { MarkdownRenderer } from './MarkdownRenderer'
import { useLanguage } from '../i18n/context'
import { languagePrivacyPath } from '../i18n/language'
import privacyEn from '../privacy/privacy.en.md?raw'
import privacyEs from '../privacy/privacy.es.md?raw'

/**
 * The privacy and cookies page (Phase 30), in Spanish and English. Its text lives in `src/privacy/`
 * — outside `content/` on purpose, so it is not an article: it is a fixed page of the site, with no
 * comments and no history block, published at `<language>/privacy/`. The same Markdown pipeline and
 * sanitizer render it.
 */
export function PrivacyPage({ base }: { base: string }) {
  const language = useLanguage()

  return (
    <article className="privacy">
      <MarkdownRenderer documentUrl={languagePrivacyPath(language, base)}>
        {language === 'es' ? privacyEs : privacyEn}
      </MarkdownRenderer>
    </article>
  )
}
