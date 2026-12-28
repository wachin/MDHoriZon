import type { Article } from './article'
import type { Language } from '../../i18n/language'

/**
 * The id of the "history of this page" entry, per language. The history is a normal article in
 * `content/` — authored in Spanish and English, with `alternate` — and the same markdown is reused as
 * the block shown under every article (Phase 26).
 */
const HISTORY_IDS: Record<Language, string> = {
  es: 'ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina',
  en: 'EN/Miscellaneous/20190801-History-of-this-page/History-of-this-page',
}

/** The line that marks where the excerpt shown under every article ends. It never reaches the DOM. */
export const HISTORY_MARKER = '<!-- leer-mas -->'

/** The in-page link HistoryBlock appends to the excerpt; the renderer turns it into the real button. */
export const HISTORY_TOGGLE_HREF = '#historia-leer-mas'

export function historyArticle(
  articles: readonly Article[],
  language: Language,
): Article | undefined {
  return articles.find((article) => article.id === HISTORY_IDS[language])
}

export function splitHistory(body: string): { lead: string; rest: string } {
  const at = body.indexOf(HISTORY_MARKER)

  if (at === -1) return { lead: body, rest: '' }

  return {
    lead: body.slice(0, at).trimEnd(),
    rest: body.slice(at + HISTORY_MARKER.length).trim(),
  }
}

/** Demotes the leading `# ` heading to `## `: the block sits below the article's own `h1`. */
export function demoteLead(lead: string): string {
  return lead.replace(/^# /, '## ')
}
