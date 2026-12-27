import type { ReactNode } from 'react'
import { LanguageContext } from './context'
import type { Language } from './language'

/** Provides the language of the current URL to every component below. */
export function LanguageProvider({
  language,
  children,
}: {
  language: Language
  children: ReactNode
}) {
  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  )
}
