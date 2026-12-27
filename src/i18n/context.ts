import { createContext, useContext } from 'react'
import type { Language } from './language'
import { text } from './texts'
import type { TextKey } from './texts'

/**
 * The active language for the components. The default is English so a component rendered on its own
 * (in a unit test) keeps its English words; the application always wraps everything in the provider
 * with the language from the URL.
 */
export const LanguageContext = createContext<Language>('en')

export function useLanguage(): Language {
  return useContext(LanguageContext)
}

export function useText(): (
  key: TextKey,
  vars?: Record<string, string | number>,
) => string {
  const language = useLanguage()

  return (key, vars) => text(language, key, vars)
}
