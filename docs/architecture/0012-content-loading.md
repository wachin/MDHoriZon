# 0012. Content loading: bundled first, and real paths

- **Status:** accepted — implemented in Phase 10
- **Date:** 2026-12-21
- **Context:** Phase 10; builds on [ADR 0009](0009-content-model.md) (identity), [ADR 0008](0008-assets-and-the-content-package.md)
  (relative assets) and [ADR 0011](0011-publishing-for-search.md) (real paths)

## Context

Until Phase 10 the application rendered the Golden Test Document — the rendering contract — and the
133-entry library lived in `content/` with nothing reading it but the tests. The roadmap names three
content sources (bundled, web-hosted, downloaded-to-local) and four requirements: a content manifest,
a version identifier, relative asset resolution and error handling.

GitHub Pages serves static files with no rewrite rules, so an address such as
`/MDHoriZon/es/appimage/20260916-que-es-una-appimage/appimage/` is answered by the platform's 404 page
unless something makes it answer with the application.

## Decision

1. **Source A (bundled) is implemented first.** `src/core/content/bundled.ts` imports every
   `content/**/*.md` as raw text at build time through Vite's `import.meta.glob`, and builds the manifest
   from the same `buildManifest` the tests use. No server, works offline from the first load, and a
   web-hosted source (B) can be added later by producing the same `{ path, text }` list — the renderer
   and the views never learn where the text came from.
2. **A content `version` is part of the manifest.** A deterministic FNV-1a fingerprint over
   `path + text` of every document, in sorted order: the same library gives the same value, any changed
   byte gives another. It is a cache and offline-library key, not a security hash.
3. **URLs are real paths, derived from the article id** (`src/core/content/urls.ts`): each segment is
   slugified (accents stripped, lowercase, hyphens), and a collision — two ids that slugify the same —
   gets a suffix derived from the id so both stay reachable and the result is a function of the set of
   articles, not their order. The base path is applied in one place, so a WebView and a Pages build
   share everything else.
4. **Client-side routing over the History API**, with `AppLink` intercepting plain left clicks and
   `popstate` for the browser's back/forward. GitHub Pages gets a `404.html` copy of `index.html`
   (emitted by the build) so every real path loads the application. Fragments are not used
   ([ADR 0011](0011-publishing-for-search.md)).
5. **Assets the bundle cannot contain are copied to the same path the document asks for**:
   `content/**` minus its Markdown is published under `dist/content/…`, so `documentUrlOf` resolves
   `images/…` exactly as the dev server does.
6. **Until Phase 13 the per-page metadata is set from the client**: `document.title` and
   `<meta name="description">` follow the route. The values are the ones static per-article HTML will
   carry, so the two cannot drift apart when Phase 13 renders them at build time.
7. **Error handling**: an unknown pathname resolves to a plain "not found" view that links back to the
   index; a missing image keeps the placeholder the renderer already shows; frontmatter problems are
   reported as manifest warnings rather than thrown.

## Alternatives considered

- **Hash routing (`#/article`).** Rejected: fragments are not separate pages to a search engine
  ([ADR 0011](0011-publishing-for-search.md)), and all articles would be one page.
- **URL from the article id, URL-encoded.** Rejected: addresses with `%20` and `%C3%B1` are unreadable
  and fragile; slugs are what a reader can type.
- **Emit a manifest file and lazy-load the Markdown now.** Deferred to Phase 18: the eager import puts
  the 1.3 MB of Markdown in the entry bundle (about 765 kB gzipped). It is the simplest thing that
  works and the size is Phase 18's problem to solve — a generated manifest plus one chunk per article.
- **A router dependency.** Rejected: the whole router is under sixty lines, and a dependency for it
  would be harder to keep compatible with older WebViews than the fifty lines are.

## Consequences

- The application now serves the library: an index grouped by programme, one page per article with
  its own URL, the outline, related articles and the reading aids.
- The bundle grew from about 870 kB to 2.3 MB (765 kB gzipped) because every document is in it; the
  search and navigation phase and Phase 18 (bundle budget) are where that is split up.
- About 56 MB of images are copied to the published site; they load lazily, and optimising them is
  content work and Phase 18.
- Still client-rendered: a crawler sees the shell, not the articles, until Phase 13 emits HTML per
  article. The route table is the same map Phase 13 will use to generate those files.
- A web-hosted source (B) and the offline download (C, Phase 11) plug in where `bundled.ts` does —
  same manifest, same routes.
