# Changelog

All notable changes to MDHoriZon are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). `0.9.0` is the reading core with Phases 0–9
complete; `1.0.0` is the first live site — the reader with its real library, bilingual, prerendered and
published to GitHub Pages.

## [0.9.0] — 2026-12-21

The reading core, complete and patrolled by 450 tests. The deployed site renders the **Golden Test
Document** — the project's rendering contract — through the same pipeline the reader will use. The
real library (133 entries under `content/`) is indexed and validated, but serving it is Phase 10 and
not part of this release.

### Added

- Markdown rendering core: GFM tables, code blocks with copy button, KaTeX mathematics, Mermaid
  diagrams, task lists, footnotes and heading anchors.
- Layered sanitization policy: raw HTML from a document never reaches the DOM, every plugin's
  output passes through an unconditional sanitization stage, and an explicit URL policy runs on both.
- Reading experience: typography scaled from one `--reading-width`, light and dark themes with a
  sun/moon toggle that follows the operating system until the reader chooses, a table of contents, a
  heading navigator panel with tree guides and branch counts, and a reading-progress bar.
- Video: a click-to-play player for a YouTube link that stands alone in a paragraph — nothing is
  requested from YouTube until the reader presses play, and it never loads on page load.
- Content model (Phase 9): identity derived from the folder tree, frontmatter that is optional and
  wins when present, the Blogger cover rule, legacy Blogger markup rescued before rendering, a
  deterministic manifest, tag and section indexes, and search as a query.
- Related articles: a row of cards at the end of an article, chosen from the same collection, the
  same programme, shared tags and shared subject words.
- Content metadata: a `description` and `tags` on the first line of each of the 133 entries, drafted
  by `tools/metadata-drafts.mjs` from the entries' own words and ready to edit.

### Changed

- The default cover is served as WebP: 146 KB instead of the 1.17 MB PNG it replaced.
- CSS is built for the older WebViews the project targets (`cssTarget` set explicitly) so media
  queries keep the portable form.

### Security

- No `dangerouslySetInnerHTML` anywhere in the renderer; Mermaid's SVG passes through DOMPurify and a
  deny-unless-local reference policy before it is inserted.
- No vulnerabilities in the dependency tree at the time of release.

### Fixed

- Dark-mode table borders were invisible on a phone; the dark palette now has its own border colour.
- Nine entries that rendered without a title or with dead links were corrected in the content.
- Two folders whose date prefix had nine digits were renamed to their intended dates.

## [Unreleased]

### Added

- README: a «Dependency updates (Dependabot)» subsection of the reuse guide — what Dependabot is,
  where the versions and alerts come from (GitHub, the npm registry, the actions' repositories, the
  GitHub Advisory Database), the monthly schedule, what it does to the repository, that a fork must
  enable it in its settings, and how to change or disable it.

### Changed

- Dependabot checks for dependency updates once a month instead of weekly
  (`schedule.interval: monthly` in `.github/dependabot.yml`).

## [1.0.0] — 2026-12-29

The first stable release: **the site is live** at <https://wachin.github.io/MDHoriZon/> — the real
library in Spanish (`/es/`) and English (`/en/`), prerendered to HTML, searchable, tagged, with light and
dark themes, a PWA, the history and byline, the footer, the privacy page, optional Disqus comments and
AdSense, deployed to GitHub Pages by GitHub Actions. The changes below are everything added since
0.9.0. The remaining work (the offline library, Phase 17, and Android/iOS packaging, Phases 18–20) is
in [`ROADMAP.md`](ROADMAP.md).

### Added

- **Content loading (Phase 10)** — the application serves the real library: an index grouped by
  programme (133 articles in 56 programmes), one page per article at a real path derived from its
  folders, the outline beside the article, related articles below it, and a `404.html` fallback so
  every path works on GitHub Pages.
- A content `version` in the manifest (deterministic fingerprint of the documents) for caches and the
  offline library to come.
- **Progressive Web App (Phase 11)** — the site is installable and reads offline: generated web app
  manifest and icons, a service worker that precaches the shell, answers navigations with it and
  drops old caches on activate, and an offline notice in the header.
- Icons for the installed app, generated from the project's favicon (`public/icons/`).
- **Web publishing (Phase 12)** — every article is a static HTML page at its own URL, prerendered with
  the same application components and hydrated in the browser: title, description, canonical link, Open
  Graph tags, `lang`, `hreflang` from an optional `alternate` field, `sitemap.xml`, `robots.txt` and a
  prerendered 404 page.
- **Search and navigation (Phase 13)** — a search screen with highlighting, previous/next, tags as filters, reading position, recently read and bookmarks (all local to the browser).
- **Bundle split (Phase 14)** — the Markdown library is out of the entry chunk: metadata-only manifest, one on-demand chunk per article, one lazy bodies chunk for search. Initial JS 2 262 → 1 072 KB (743 → 322 KB gzip); prerendered HTML still carries the full text; the offline notice no longer appears in the static HTML.
- **Images as WebP (Phase 14)** — 137 raster images converted (49.6 MB → 10.7 MB); screenshots keep lossless WebP, photos quality 82/90; 88 Markdown references updated; SVG and existing WebP untouched.
- **Accessibility (Phase 15)** — skip link and landmarks, global focus ring, reduced-motion support, an `h1` on every page; audited with the browser's accessibility tree (no interactive control without a name) and tests.
- **Cross-platform matrix (Phase 16, web columns)** — `scripts/validate-matrix.mjs` runs the built site in headless Chromium and validates Desktop Web, Mobile Web and Offline (Markdown, GFM, tables, wide tables, code, copy button, images, themes, navigation, security, no overflow). Android/iOS wait for Phases 18–20.
- **Home page (Phase 23)** — newest first, 50-entry responsive mosaic with "See more…", right sidebar with an AdSense unit (slot configured by `VITE_ADSENSE_SLOT`) and a tag cloud (45 tags then "See more…").
- **Language separation (Phase 24)** — `/es/` and `/en/` homes and article sets, language from the URL, es/en interface dictionary and dates, ES | EN selector (to the translation via `alternate`, else the other home), search and every list filtered by active language; `/` stays Spanish with canonical `/es/`, root out of the sitemap.
- **Article tags panel (Phase 25)** — every article shows the site's tag cloud (the same as the home page, active language: first 45 tags plus "See more…") in the right-hand panel on wide screens, and under the article on narrower ones.
- **History of the site under every article (Phase 26)** — the history as an article in Spanish and English, shown after the related articles with a marked excerpt and an inline 'Leer más…' / 'Read more…' button right after the text that reveals the rest and its images in place.
- **Comments (Phase 27)** — Disqus under the history block on every article, in both languages, loaded only when the Disqus shortname is configured (`VITE_DISQUS_SHORTNAME`); the thread follows the article and its language.
- **Tag lists and article tags (Phase 28)** — clicking a tag opens the list of articles that carry that exact tag in the active language (multi-word tags included); the article's header shows its own tags instead of the Save button.
- **Footer (Phase 29)** — every page ends with icon links to the author's X, Facebook, Instagram, YouTube, email, GitHub, and the site's home, labelled on hover and in the active language.
- **Privacy and cookies & footer legal line (Phase 30)** — `/es/privacy/` and `/en/privacy/` (plus the `/privacy/` root alias) as fixed, localised pages rendered from Markdown in `src/privacy/`, in the sitemap; the footer shows «© 2027 Washington Indacochea Delgado · GPL-3.0 | Privacidad y cookies» with the privacy link.
- **Home mosaic columns (Phase 23 update)** — 2 cards per row on phones, 3 on tablets, 4 on the 1360×768 monitor (also at the usual 90 % browser zoom), 5 from 1600 px and 6 from 1920 px, with larger covers.
- **Site name in the header (Phase 31)** — «Proyecto Facilitar el Software Libre en el Ecuador» on two lines, left-aligned with the content, «PFSLE» on phones, linking to the site root.
- **Author byline (Phase 32)** — every article's meta line ends with «- Por Washington Indacochea Delgado» («- By …» in English), the name linking to the history of the page in the active language.
- **Documentation for reusing the engine (Phase 33)** — a complete README guide to clone the engine for your own tutorial site, replace `content/ES` and `content/EN`, write the frontmatter, place images, translate, and publish on GitHub Pages; the features/status/repository sections refreshed; the deploy workflow now takes the Pages origin for canonical URLs, hreflang, sitemap and robots.txt.
- **AI-agent prompt template (Phase 34)** — README: a fill-in English prompt (with `<…>` placeholders) for an AI agent to adapt a forked copy of the site after the user has already replaced `content/ES` and `content/EN`, covering metadata, branding, footer, privacy, tests, the full gate and the manual GitHub steps.
- **Move announcement and migration prompt (Phase 35)** — the move announcement for the blog (delivered to Blogger) and the migration prompt for an AI agent (kept by the author) to copy the non-duplicate blog entries into `content/ES/` and translate them into `content/EN/`.
- **Content: tags rewritten from the titles** — all 132 article pairs (ES and EN) re-tagged with concrete, title-derived tags (multi-word tags included, e.g. `visual studio code`, `dispositivos usb`, `inteligencia artificial` / `artificial intelligence`); generic leftovers (`apt`, `token`, unrelated distros) removed, and the English side mirrors the Spanish one.

Phase 17 (offline library) and the Android/iOS packaging (Phases 18–20) are next; see `ROADMAP.md`.
