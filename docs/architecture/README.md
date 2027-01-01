# Architecture decisions

This directory holds **decision records**: the notes that explain _why_ the project is built the way it is. The
roadmap says what gets built; these notes say how and why, so that a contributor (or a future maintainer) does not
have to reverse-engineer the reasoning from the code.

Tooling discoveries belong here too. `ROADMAP.md` asks for exactly that: _"During research, record useful
discoveries in `docs/architecture/` instead of putting every observation into source code comments."_

## When a note is required

Write one when you:

- choose or replace a library (test runner, sanitizer, diagram renderer, content loader…);
- change the boundary between the Markdown core and the UI;
- decide a policy that affects untrusted input (sanitization allowlist, URL handling, raw HTML);
- introduce a cross-cutting pattern (lazy loading, offline storage, error boundaries);
- resolve an ambiguity that the roadmap left open.

Small, local implementation choices do **not** need a record. If in doubt: would a reviewer ask "why this way?".

## How to write one

Copy the template below into `docs/architecture/NNNN-short-kebab-title.md`, using the next free number
(`0001`, `0002`, …). Keep it short — one page is usually enough. Then reference it from the pull request.

```markdown
# NNNN. Short title

- **Status:** proposed | accepted | superseded by NNNN
- **Date:** YYYY-MM-DD
- **Context:** roadmap phase/milestone, if any

## Context

What problem forced a decision, and what constraints apply (offline, WebView, bundle size, security, accessibility).

## Decision

What was decided, in one or two sentences, in the active voice.

## Alternatives considered

What else was on the table, and why it lost. Include "do nothing" when it was a real option.

## Consequences

What becomes easier, what becomes harder, and what is now committed. Note anything that will need revisiting.
```

## Open decisions

These are already recorded as tasks in [`ROADMAP.md`](../../ROADMAP.md) and are waiting for the first contributor who
wants to own them:

| Decision                                                                                              | Where    |
| ----------------------------------------------------------------------------------------------------- | -------- |
| Test runner and test layout — **decided**, see 0001                                                   | Phase 3  |
| Sanitization policy — **shape decided**, see 0003; the element, attribute and URL-scheme lists remain | Phase 2  |
| Frontmatter parser and the supported metadata model                                                   | Phase 9  |
| Content loading sources and their precedence                                                          | Phase 10 |
| Offline storage mechanism and integrity strategy                                                      | Phase 17 |

## Existing records

| Record                                                    | Decision                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [0001](0001-test-runner-and-test-layout.md)               | Vitest, and where each kind of test lives (colocated unit/component tests vs `tests/` for fixtures)                                                                                                                                                                      |
| [0002](0002-reference-material-lives-outside-the-repo.md) | Third-party projects are not vendored into this repository; references are pinned in [`docs/references.md`](../references.md)                                                                                                                                            |
| [0003](0003-sanitization-policy.md)                       | The sanitization policy is layered and none of its layers is optional: no raw HTML from the document, an unconditional sanitization stage for plugin-generated markup, and an explicit URL policy                                                                        |
| [0004](0004-editor-out-of-scope.md)                       | The Markdown editor is out of scope: Phases 21–22 removed, no editor code or editor dependency, and a returning editor would be a separate project                                                                                                                       |
| [0005](0005-phase-2-security-policy.md)                   | The explicit element, attribute and URL-scheme lists, plus the reviews of `data:` URLs, SVG, embedded HTML, external images and links opened from the WebViews                                                                                                           |
| [0006](0006-mermaid-svg-boundary.md)                      | Mermaid's SVG boundary: lazy loading, defensive configuration, three sanitisation stages that insert an element rather than markup, and the source as the reader's fallback                                                                                              |
| [0007](0007-theming.md)                                   | One palette in one file using the roadmap's variable names; the theme resolved in JavaScript onto `data-theme`; a persisted manual choice; and WCAG AA contrast asserted by test in both schemes                                                                         |
| [0008](0008-assets-and-the-content-package.md)            | Relative asset URLs are resolved at render time against the document's own location, never rewritten into the document; a content package is a document plus the assets its relative paths reach, stored package-relative so a copy keeps working                        |
| [0009](0009-content-model.md)                             | Identity comes from the folder tree: `id` from the path, language/program/date from the folders, frontmatter optional and winning when present, and legacy Blogger markup rescued in the text                                                                            |
| [0010](0010-media-and-embeds.md)                          | Videos: the cover is YouTube's own thumbnail (needs no player), legacy embeds are rescued as links, and playing in place is a click-to-play facade that contacts YouTube only when the reader presses play                                                               |
| [0011](0011-publishing-for-search.md)                     | Publishing for search: one HTML file per article at build time, real paths (never fragments), canonical and Open Graph tags, `hreflang` for ES/EN, `sitemap.xml` + `robots.txt` generated from the same list — **proposed**                                              |
| [0012](0012-content-loading.md)                           | Content loading: the library bundled at build time, a content version, real slugged paths with a 404.html fallback, and relative assets copied beside the documents                                                                                                      |
| [0013](0013-pwa-web-offline.md)                           | The PWA: a hand-written service worker generated at build time, versioned caches, invalidation on activate, the cached shell answering navigations, an offline badge — and the two things it deliberately leaves to Phases 12 and 17                                     |
| [0014](0014-static-html-publishing.md)                    | Publishing: the application prerendered to one HTML page per article, one head description for the static file and the client, `hreflang` from the optional `alternate` field, sitemap and robots.txt from the same routes                                               |
| [0015](0015-search-and-navigation.md)                     | Search at `/search/` with highlighting, previous/next, reading position, recents and bookmarks in local storage, tags as search filters                                                                                                                                  |
| [0016](0016-performance-measurements.md)                  | Performance measurements: 2 262 KB entry (743 KB gzip) with the whole library in it, 54.9 MB of images; re-render fixed with `memo`, the split planned                                                                                                                   |
| [0017](0017-accessibility.md)                             | Accessibility audit: skip link and landmarks, focus fallback, reduced motion, page `h1` guarantee; accessibility-tree measurements and the remaining content-level heading issues                                                                                        |
| [0018](0018-cross-platform-matrix.md)                     | Cross-platform matrix: Desktop Web, Mobile Web and Offline validated by a headless script; Android/iOS columns wait for Phases 18–20                                                                                                                                     |
| [0019](0019-home-mosaic-and-sidebar.md)                   | Home page: newest first, 50-item responsive mosaic with 'See more…', right sidebar with a manual AdSense slot and the 45-tag cloud                                                                                                                                       |
| [0020](0020-language-separation.md)                       | Language from the URL: `/es/` and `/en/` homes, es/en dictionary and dates, selector, language-filtered views and search                                                                                                                                                 |
| [0021](0021-article-tags-panel.md)                        | The site's tag cloud (the same as the home page) in the article's right-hand panel on wide screens, under the article otherwise, linking to the active language's tag search                                                                                             |
| [0022](0022-history-block.md)                             | The history of the site as an article in both languages, shown after the related articles with a marker-split excerpt and a 'Leer más'/'Read more' button that reveals the rest in place                                                                                 |
| [0023](0023-comments-disqus.md)                           | Disqus comments under the history block, loaded only when `VITE_DISQUS_SHORTNAME` is set; per-article thread reset on client-side navigation                                                                                                                             |
| [0024](0024-tag-lists-and-article-tags.md)                | Tag chips open the list of articles carrying the tag (`?tag=`, multi-word tags included); the article's own tags in its header replace the Save button                                                                                                                   |
| [0025](0025-footer-links.md)                              | Footer with the author's sites as icon links (X, Facebook, Instagram, YouTube, email, GitHub, website), named on hover and localised                                                                                                                                     |
| [0026](0026-privacy-page.md)                              | A localised privacy and cookies page as a fixed page (`/es/privacy/`, `/en/privacy/`, root alias) with real third-party facts, sitemap entries, and the footer's legal line with the privacy link                                                                        |
| [0027](0027-site-name-in-the-header.md)                   | The header's site name: full name on two lines left-aligned (PFSLE on phones), linking to the deployment root                                                                                                                                                            |
| [0028](0028-author-byline.md)                             | The author's name after the date on every article, linked to the history of the active language                                                                                                                                                                          |
| [0029](0029-first-visit-privacy-notice.md)                | A first-visit privacy notice fixed at the bottom (the strings-of-heaven system): informational, dismissible, remembered in `mdhorizon:notice-accepted`, hidden on the privacy page and absent from the prerendered HTML; amended by 0030                                 |
| [0030](0030-cookie-consent-and-declaration.md)            | Cookie consent before any third-party storage: Accept all / Reject all / Configure, `mdhorizon:consent` for six months, AdSense and Disqus loaded only with consent, and a full cookie declaration (own storage, Google, Disqus and partners, YouTube) in both languages |
| [0031](0031-search-occurrence-counts.md)                  | Each search result shows how many times the searched words occur (`N veces` / `N times`): title once, tags, description and body; several words added; `tag:` not counted; order and matching unchanged; amended by 0032                                                 |
| [0032](0032-search-per-word-and-tag-counts.md)            | Each result breaks the counts down per searched word: `palabra (n)  tag (n)` — occurrences in title/description/body and how many tags contain it (zeros shown); typed order; `tag:` filters add no row; matching/order unchanged; amended by 0033                       |
| [0033](0033-search-line-previews.md)                      | Search results preview up to four readable matching lines (`Mostrar más (N)` / `Mostrar menos`), shared lines once with all words marked; matching, counts and lines use the same cleaned Markdown text (no URLs/images); header stays compact                           |
| [0034](0034-exact-word-search.md)                         | Double-quoted words search the exact whole word (`"jack"` matches jack/JACK but not qjackctl; `"JACK"` equals `"jack"`); applied to matching, counts, tags, lines and highlighting; the tutorial explains it                                                             |
