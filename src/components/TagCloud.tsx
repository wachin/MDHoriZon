import { useState } from 'react'
import type { Article } from '../core/content/article'
import { buildTagIndex } from '../core/content/manifest'
import { AppLink } from './AppLink'
import { useLanguage, useText } from '../i18n/context'
import { languageSearchPath } from '../i18n/language'

/** How many tags the cloud shows before its "See more…" button. */
const TAGS_FIRST = 45

/**
 * Every tag in use in one language, most used first, as chips that open that tag's search — the same
 * cloud on the home page and in the article's right-hand panel (Phase 25). The first 45 tags show
 * straight away; "See more…" reveals the rest.
 */
export function TagCloud({
  articles,
  base,
}: {
  articles: readonly Article[]
  base: string
}) {
  const language = useLanguage()
  const t = useText()
  const [allTags, setAllTags] = useState(false)

  const tags = buildTagIndex([...articles])

  if (tags.length === 0) return null

  const tagsShown = allTags ? tags : tags.slice(0, TAGS_FIRST)

  return (
    <>
      <h2 className="index-sidebar-title">{t('tagsTitle')}</h2>
      <p className="index-count tag-cloud">
        {tagsShown.map(({ tag, articles: tagged }) => (
          <AppLink
            key={tag}
            className="tag-chip"
            href={`${languageSearchPath(language, base)}?q=${encodeURIComponent(tag)}`}
          >
            {tag} <span className="index-group-count">({tagged.length})</span>
          </AppLink>
        ))}
      </p>
      {tags.length > TAGS_FIRST && (
        <button
          type="button"
          className="index-more"
          onClick={() => setAllTags((value) => !value)}
        >
          {allTags ? t('showLess') : t('showMore')}
        </button>
      )}
    </>
  )
}
