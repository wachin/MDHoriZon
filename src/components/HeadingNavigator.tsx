import { buildHeadingTree } from '../core/navigation/headings'
import { useText } from '../i18n/context'
import type { ArticleHeading, HeadingTree } from '../core/navigation/headings'
import { useActiveHeading } from './useActiveHeading'

export type HeadingNavigatorProps = {
  headings: ArticleHeading[]
}

/**
 * The heading navigator: the outline of the document, in a panel beside it — the same idea as the
 * outline pane in Obsidian, VNote or Typora, and as a static block in an older reader.
 *
 * It is the table of contents, but not a different one: the headings come from the same `readHeadings`
 * the collapsed list uses, and the anchors are the ids `rehype-slug` generated. What it adds is that
 * it *stays* while the article scrolls past it, and that the line the reader is in is marked with
 * `aria-current="location"`.
 *
 * On a narrow screen the panel is hidden by CSS and the collapsed list takes over — there is no room
 * for a second column on a phone, and pretending there is puts the article off the screen.
 */
export function HeadingNavigator({ headings }: HeadingNavigatorProps) {
  const t = useText()
  const active = useActiveHeading(headings)

  // A list of one heading is noise, and of none is a broken control.
  if (headings.length < 2) return null

  return (
    <nav className="heading-nav" aria-label={t('headings')}>
      <p className="heading-nav-title">{t('headings')}</p>
      <HeadingList nodes={buildHeadingTree(headings)} active={active} />
    </nav>
  )
}

function HeadingList({
  nodes,
  active,
}: {
  nodes: HeadingTree[]
  active: string | undefined
}) {
  return (
    <ol className="heading-list">
      {nodes.map((node) => (
        <li key={node.heading.id}>
          <a
            className="heading-link"
            href={`#${node.heading.id}`}
            aria-current={node.heading.id === active ? 'location' : undefined}
          >
            <span className="heading-label">{node.heading.text}</span>
            {/* How many sub-headings this branch has, as an outline pane shows it. Decorative: the
                link's name stays the heading's text, and a count read out between the title and the
                next link would be noise. */}
            {node.children.length > 0 ? (
              <span className="heading-count" aria-hidden="true">
                {node.children.length}
              </span>
            ) : null}
          </a>
          {node.children.length > 0 ? (
            <HeadingList nodes={node.children} active={active} />
          ) : null}
        </li>
      ))}
    </ol>
  )
}
