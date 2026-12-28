import type { Article } from '../core/content/article'
import { absoluteUrl } from './head'
import type { Origins } from './head'

/**
 * `sitemap.xml` and `robots.txt`, generated from the same list of articles the pages were built from.
 *
 * A sitemap is a hint, not a submission — but it is the only way to tell a search engine about every
 * page at once, and generating it from the pages that were actually written is what stops it from
 * advertising a URL that does not exist.
 *
 * `robots.txt` names the sitemap by its absolute address, because the file is read from the site root
 * and a relative path there means nothing.
 */
export function buildSitemap(
  articles: readonly Article[],
  origins: Origins,
  pathFor: (article: Article) => string,
  homePaths: readonly string[],
  extraPages: readonly string[] = [],
): string {
  const entries: string[] = []

  // The language homes, never the deployment root: `/` is the same page as `/es/` and is not a page
  // of its own in the index (Phase 24).
  for (const home of homePaths) {
    entries.push(
      `  <url>\n    <loc>${escapeXml(absoluteUrl(origins, home))}</loc>\n  </url>`,
    )
  }

  for (const page of extraPages) {
    entries.push(
      `  <url>\n    <loc>${escapeXml(absoluteUrl(origins, page))}</loc>\n  </url>`,
    )
  }

  for (const article of articles) {
    const loc = absoluteUrl(origins, pathFor(article))
    const lastmod =
      article.date === undefined
        ? ''
        : `\n    <lastmod>${escapeXml(article.date)}</lastmod>`

    entries.push(
      `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmod}\n  </url>`,
    )
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}

export function buildRobotsText(origins: Origins): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${absoluteUrl(origins, `${origins.base}sitemap.xml`)}`,
    '',
  ].join('\n')
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
