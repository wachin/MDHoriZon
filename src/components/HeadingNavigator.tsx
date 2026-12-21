import { buildHeadingTree } from '../core/navigation/headings'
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
  const active = useActiveHeading(headings)

  // A list of one heading is noise, and of none is a broken control.
  if (headings.length < 2) return null

  return (
    <nav className="heading-nav" aria-label="Headings">
      <p className="heading-nav-title">Headings</p>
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
            {node.heading.text}
          </a>
          {node.children.length > 0 ? (
            <HeadingList nodes={node.children} active={active} />
          ) : null}
        </li>
      ))}
    </ol>
  )
}
