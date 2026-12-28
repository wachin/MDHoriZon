/**
 * Writes the static pages (Phase 12): the same application components rendered once per route, so a
 * crawler and a reader without JavaScript get the article in the HTML.
 *
 * Runs after the client build (`vite build`) and the server build (`vite build --ssr`). It takes the
 * built `index.html` as the template, injects each page's markup and head, and writes the sitemap and
 * robots.txt from the same list of routes that were written — a sitemap cannot advertise a page the
 * build did not produce.
 *
 * Nothing here re-implements rendering: `render()` calls the components the browser hydrates.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')

const rawBase = (process.env.VITE_BASE ?? '').trim()
const base = rawBase === '' ? '/MDHoriZon/' : `${rawBase.replace(/\/+$/, '')}/`

const server = await import(
  pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href
)
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const site = server.siteInfo()

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeText = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function pageHtml(rendering) {
  return template
    .replace('<html lang="en">', `<html lang="${rendering.head.lang}">`)
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeText(rendering.head.title)}</title>`,
    )
    .replace(
      /<div id="root"><\/div>/,
      `<div id="root" data-pathname="${escapeAttr(rendering.dataPathname)}">${rendering.html}</div>`,
    )
    .replace('</head>', `    ${server.headToHtml(rendering.head)}\n  </head>`)
}

let written = 0

for (const pathname of server.publishedPaths()) {
  const rendering = server.render(pathname)
  const relative = pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname

  const file =
    relative === ''
      ? join(dist, 'index.html')
      : join(dist, relative, 'index.html')

  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, pageHtml(rendering))
  written += 1
}

// A path that names no page: the 404.html GitHub Pages serves. It is rendered too, so even the
// not-found page is readable without JavaScript.
writeFileSync(
  join(dist, '404.html'),
  pageHtml(server.render(`${base}__not-found__`)),
)

writeFileSync(
  join(dist, 'sitemap.xml'),
  server.buildSitemap(
    site.articles,
    site,
    (article) => server.articleHref(server.routes, article, base),
    site.homes,
    site.pages,
  ),
)
writeFileSync(join(dist, 'robots.txt'), server.buildRobotsText(site))

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })

console.log(
  `prerendered ${written} pages (base ${base}), sitemap and robots.txt written`,
)
