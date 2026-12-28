import { useEffect, useId, useState } from 'react'
import type { Article } from '../core/content/article'
import { loadArticleBody } from '../core/content/bundled'
import {
  demoteLead,
  HISTORY_TOGGLE_HREF,
  splitHistory,
} from '../core/content/history'
import { documentUrlOf } from '../core/content/urls'
import { useText } from '../i18n/context'
import { HistoryContext } from './history-context'
import { MarkdownRenderer } from './MarkdownRenderer'

/**
 * The history of the site, under every article (Phase 26): the excerpt up to the marked line, and a
 * "Leer más" / "Read more" button that reveals the rest — text and images — in place. The markdown is
 * the history article's own, rendered against its document URL so its relative images resolve.
 */
export function HistoryBlock({
  history,
  base,
}: {
  history: Article
  base: string
}) {
  const t = useText()
  const id = useId()
  const [expanded, setExpanded] = useState(false)
  const [, setBodyVersion] = useState(0)

  // In the client build the history is metadata until its body chunk is loaded (Phase 14). The
  // prerendered page already has it; a client-side navigation has to fetch it like any article body.
  useEffect(() => {
    if (history.body !== '') return

    let cancelled = false

    void loadArticleBody(history).then(() => {
      if (!cancelled) setBodyVersion((value) => value + 1)
    })

    return () => {
      cancelled = true
    }
  }, [history])

  const { lead, rest } = splitHistory(history.body)

  if (lead === '') return null

  const documentUrl = documentUrlOf(history, base)
  // The "Leer más" placeholder goes at the end of the excerpt's last paragraph — the same line as the
  // text — and the renderer turns it into the real button (see Link).
  const excerpt =
    rest === '' ? lead : `${lead} [${t('readMore')}](${HISTORY_TOGGLE_HREF})`

  return (
    <section className="history-block">
      <HistoryContext.Provider
        value={{
          expanded,
          controlsId: id,
          toggle: () => setExpanded((value) => !value),
        }}
      >
        <MarkdownRenderer documentUrl={documentUrl}>
          {demoteLead(excerpt)}
        </MarkdownRenderer>
        {rest !== '' && (
          <div id={id} hidden={!expanded}>
            {expanded && (
              <MarkdownRenderer documentUrl={documentUrl}>
                {rest}
              </MarkdownRenderer>
            )}
          </div>
        )}
      </HistoryContext.Provider>
    </section>
  )
}
