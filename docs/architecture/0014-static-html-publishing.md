# 0014. Every article as a static HTML page

- **Status:** accepted — implemented in Phase 12
- **Date:** 2026-12-21
- **Context:** Phase 12; executes the plan recorded in [ADR 0011](0011-publishing-for-search.md)

## Context

Until Phase 12 the deployed site was a client-rendered shell: a crawler received one URL, no article
text and a 404 status on every article path. The roadmap's Phase 12 is the publishing phase, and ADR 0011
is its plan: one HTML file per article, real paths, canonical links, `hreflang`, a sitemap and robots.txt.

## Decision

1. **Prerender with the application's own components.** `src/entry-server.tsx` calls `App` — the same
   components, router and Markdown pipeline — through `renderToString`; `scripts/prerender.mjs` runs after
   the client and SSR builds, injects the markup into a pathname-keyed root
   (`<div id="root" data-pathname="…">`) and writes `dist/<route>/index.html` for every article and the
   index. No second renderer exists. The browser **hydrates** the markup instead of replacing it
   (`src/main.tsx`), reading the pathname from the root so the first client render matches the server's.
2. **One description of a page's head** (`src/seo/head.ts`): title, language, description, canonical,
   Open Graph, the language alternates and `x-default`. The prerender writes it into the static file and
   the application applies the same object on client-side navigation — so the two cannot disagree. Only
   tags marked `data-managed-head` are replaced; the manifest link, icons and theme colours belong to the
   build.
3. **`hreflang` comes from the content.** An optional frontmatter field `alternate` names the other
   language's entry by id; `articleHead` emits that alternate only when the entry declares one. The
   EN/ES pairs in the library (JACK, the AI environment guide) declare it. Every page also references
   itself (`hreflang="<its language>"`) and `x-default`.
4. **`sitemap.xml` and `robots.txt` are generated from the same routes that were written**, with
   absolute URLs built from `VITE_SITE_ORIGIN` (default `https://wachin.github.io`) and the deployment
   base, so they can never advertise a page the build did not produce.
5. **The 404 page is prerendered too** (`404.html`): "Page not found" is readable without JavaScript.
6. **The site origin is a fact of the deployment**, read from `VITE_SITE_ORIGIN` with the GitHub Pages
   origin as the default; a custom domain later is a build-environment change, not a code change.

## Verification

- The build emitted **134 pages** (index + 133 articles), plus `404.html`, `sitemap.xml` (134 `<loc>`)
  and `robots.txt` pointing at the sitemap.
- An article page carries its own `<title>… — MDHoriZon</title>`, `<html lang="es">`, canonical, Open
  Graph and its body text in the HTML; the JACK pages carry `hreflang="en"`, `hreflang="es"` and
  `x-default`.
- Headless Chromium on the built site: an article loads with its title and heading, a 390 px viewport
  has no horizontal overflow.
- No article in the library contains a live formula or Mermaid diagram (both samples were syntax shown
  inside code examples); KaTeX and Mermaid remain covered by the golden-document test suite.

## What remains manual and what is not claimed

- **Search Console** is a step only the site owner can do: verify the property, submit
  `https://wachin.github.io/MDHoriZon/sitemap.xml`, request indexing.
- **A custom domain** is still undecided (ADR 0011): GitHub Pages cannot 301-redirect, so it should be
  decided before the indexed URLs matter.
- The site is still interactive only with JavaScript: the static HTML is complete enough to read and to
  index, not to use the heading navigator or the theme toggle.
