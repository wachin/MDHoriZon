import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languageHomePath } from '../i18n/language'

/** A path that names no article: say so plainly and offer the way back. */
export function NotFound({ base }: { base: string }) {
  const t = useText()
  const language = useLanguage()

  return (
    <div className="missing">
      <h1>{t('notFoundTitle')}</h1>
      <p>{t('notFoundText')}</p>
      <p>
        <AppLink href={languageHomePath(language, base)}>
          {t('backToIndex')}
        </AppLink>
      </p>
    </div>
  )
}
