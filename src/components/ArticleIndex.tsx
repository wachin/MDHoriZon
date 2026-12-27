import { useState } from 'react'
import type { Article } from '../core/content/article'
import type { ContentRoutes } from '../core/content/urls'
import { buildTagIndex, newestFirst } from '../core/content/manifest'
import { articleHref, coverUrl } from '../core/content/urls'
import { AdSlot } from './AdSlot'
import { AppLink } from './AppLink'
import { useReadingState } from './useReadingState'
import { useLanguage, useText } from '../i18n/context'
import { formatDate } from '../i18n/date'
import { languageSearchPath } from '../i18n/language'

export type ArticleIndexProps = {
  articles: readonly Article[]
  routes: ContentRoutes
  base: string
}

/** How many entries one "See more…" reveals, and how many tags the cloud shows before its own button. */
const PAGE = 50
const TAGS_FIRST = 45

/**
 * The home page: a mosaic of the newest articles, with the sidebar on the right (an ad slot and the
 * tag cloud). The date comes from each article's folder, so "newest" needs no extra field; the entries
 * without a date come after the dated ones.
 */
export function ArticleIndex({ articles, routes, base }: ArticleIndexProps) {
  const language = useLanguage()
  const t = useText()
  const ordered = newestFirst(articles)
  const [visible, setVisible] = useState(PAGE)
  const [allTags, setAllTags] = useState(false)

  const tags = buildTagIndex([...articles])
  const reading = useReadingState()
  const byId = new Map(articles.map((article) => [article.id, article]))
  const recent = reading.recent
    .map((id) => byId.get(id))
    .filter((article): article is Article => article !== undefined)
  const bookmarks = reading.bookmarks
    .map((id) => byId.get(id))
    .filter((article): article is Article => article !== undefined)

  const shown = ordered.slice(0, visible)
  const remaining = ordered.length - shown.length
  const tagsShown = allTags ? tags : tags.slice(0, TAGS_FIRST)

  return (
    <div className="index-layout">
      <div className="index-main">
        <header className="index-header">
          <h1>{t('articlesTitle')}</h1>
          <p className="index-count">
            {t('indexCount', { count: articles.length })}
          </p>
        </header>

        {(recent.length > 0 || bookmarks.length > 0) && (
          <section className="index-group" aria-label={t('yourReading')}>
            {recent.length > 0 && (
              <p className="index-count">
                <strong>{t('recentlyRead')}</strong>{' '}
                {recent.slice(0, 5).map((article, index) => (
                  <span key={article.id}>
                    {index > 0 ? ' · ' : ''}
                    <AppLink href={articleHref(routes, article, base)}>
                      {article.title}
                    </AppLink>
                  </span>
                ))}
              </p>
            )}
            {bookmarks.length > 0 && (
              <p className="index-count">
                <strong>{t('bookmarks')}</strong>{' '}
                {bookmarks.map((article, index) => (
                  <span key={article.id}>
                    {index > 0 ? ' · ' : ''}
                    <AppLink href={articleHref(routes, article, base)}>
                      {article.title}
                    </AppLink>
                  </span>
                ))}
              </p>
            )}
          </section>
        )}

        <ul className="index-cards index-grid">
          {shown.map((article) => (
            <li key={article.id}>
              <AppLink
                className="index-card"
                href={articleHref(routes, article, base)}
              >
                <img
                  className="index-card-cover"
                  src={coverUrl(article, base)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="index-card-title">{article.title}</span>
                {article.description !== undefined &&
                  article.description !== '' && (
                    <span className="index-card-description">
                      {article.description}
                    </span>
                  )}
                <span className="index-card-meta">
                  {[article.program, formatDate(article.date, language)]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </AppLink>
            </li>
          ))}
        </ul>

        {remaining > 0 && (
          <button
            type="button"
            className="index-more"
            onClick={() => setVisible((value) => value + PAGE)}
          >
            {t('showMore')}{' '}
            <span className="index-more-count">
              {t('remainingLeft', { count: remaining })}
            </span>
          </button>
        )}
      </div>

      <aside className="index-sidebar" aria-label={t('adAndTags')}>
        <AdSlot />
        <h2 className="index-sidebar-title">{t('tagsTitle')}</h2>
        <p className="index-count tag-cloud">
          {tagsShown.map(({ tag, articles: tagged }) => (
            <AppLink
              key={tag}
              className="tag-chip"
              href={`${languageSearchPath(language, base)}?q=${encodeURIComponent(tag)}`}
            >
              {tag} <span className="index-group-count">{tagged.length}</span>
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
      </aside>
    </div>
  )
}
