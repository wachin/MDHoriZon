import { useSyncExternalStore } from 'react'
import { useText } from '../i18n/context'
import type { ResolvedTheme } from '../core/theme/preference'
import {
  currentTheme,
  setThemePreference,
  subscribeToTheme,
} from '../core/theme/store'

/**
 * One button that toggles the theme: a moon in a light page, a sun in a dark one.
 *
 * The icon shows what a click will do — the mode you are going to get — rather than the one you are
 * in, which is the convention the modern sites using this control follow, and the reason the label
 * says "Switch to dark theme" rather than "Dark theme".
 *
 * What it changes is the *resolved* theme, so it works from either state: on a first visit the
 * preference is still `system` and the page follows the operating system; the first click makes a
 * choice explicit, and from then on the button simply flips between light and dark. There is no
 * "back to system" control any more — the reader asked for a toggle, not a three-way choice — but the
 * store and the storage format still understand `system`, so nothing has to be migrated.
 */
export function ThemeSwitcher() {
  const t = useText()
  const theme = useSyncExternalStore(
    subscribeToTheme,
    currentTheme,
    () => 'light' as const,
  )

  const next: ResolvedTheme = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? t('switchToDark') : t('switchToLight')

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setThemePreference(next)}
      aria-label={label}
      title={label}
    >
      {next === 'dark' ? <MoonIcon /> : <SunIcon />}
    </button>
  )
}

/*
 * Two shapes in the only two colours that can work here — `currentColor` for the stroke, so the icon
 * follows the theme like the text does. `aria-hidden` because the button already has the name; an
 * icon read out after it would say the same thing twice.
 */

function MoonIcon() {
  return (
    <svg
      data-icon="moon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg
      data-icon="sun"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}
