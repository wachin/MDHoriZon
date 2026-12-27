import type { Language } from './language'

/**
 * A date the way the language writes it: `16 de septiembre de 2026` / `September 16, 2026`.
 *
 * The stored date is a bare `YYYY-MM-DD`; it is read as UTC midnight so the day never moves with the
 * reader's time zone. An unparseable value is returned unchanged rather than guessed at.
 */
export function formatDate(
  date: string | undefined,
  language: Language,
): string {
  if (date === undefined || date === '') return ''

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)

  if (match === null) return date

  const value = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
  )

  return new Intl.DateTimeFormat(language, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(value)
}
