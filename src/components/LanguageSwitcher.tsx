import { AppLink } from './AppLink'
import { LANGUAGES } from '../i18n/language'
import type { Language } from '../i18n/language'
import { useText } from '../i18n/context'

/**
 * ES | EN, in the header, as two real links. The link of the other language goes to the article's
 * translation when it has one (the `alternate` field) and to that language's home otherwise; the
 * active language links to its own home.
 */
export function LanguageSwitcher({
  language,
  otherHref,
  currentHref,
}: {
  language: Language
  otherHref: string
  currentHref: string
}) {
  const t = useText()

  return (
    <nav className="language-switcher" aria-label={t('languageLabel')}>
      {LANGUAGES.map((code) => (
        <AppLink
          key={code}
          className="language-link"
          href={code === language ? currentHref : otherHref}
          hrefLang={code}
          lang={code}
          aria-current={code === language ? 'true' : undefined}
        >
          {code.toUpperCase()}
        </AppLink>
      ))}
    </nav>
  )
}
