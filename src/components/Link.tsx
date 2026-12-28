import { useContext } from 'react'
import type { ComponentPropsWithoutRef } from 'react'
import type { ExtraProps } from 'react-markdown'
import { HISTORY_TOGGLE_HREF } from '../core/content/history'
import { HistoryContext } from './history-context'

type AnchorProps = ComponentPropsWithoutRef<'a'> & ExtraProps

const EXTERNAL = /^https?:/i

/**
 * Links.
 *
 * External links open in a new tab and carry `rel="noopener noreferrer"`, so the destination cannot
 * take control of the reader's tab. In-page anchors and relative links are left exactly as the
 * document wrote them: resolving the latter against the document is content-loading work
 * (Phases 8 and 10), not a rendering concern.
 */
export function Link({ node: _node, href, children, ...props }: AnchorProps) {
  const history = useContext(HistoryContext)

  // The history excerpt ends with a placeholder link; inside the history block it is the real button
  // that reveals the rest, and it disappears once the rest is shown.
  if (history !== null && href === HISTORY_TOGGLE_HREF) {
    if (history.expanded) return null

    return (
      <button
        type="button"
        className="history-more"
        aria-expanded={history.expanded}
        aria-controls={history.controlsId}
        onClick={history.toggle}
      >
        {children}
      </button>
    )
  }

  const external = typeof href === 'string' && EXTERNAL.test(href)

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  )
}
