# 0021. The article's tags in the right-hand panel

- **Status:** accepted — implemented in Phase 25
- **Date:** 2026-12-27
- **Context:** the author asked that any article, in Spanish or in English, also show its tags in the
  right-hand panel. Follows [ADR 0019](0019-home-mosaic-and-sidebar.md) (the home sidebar) and
  [ADR 0020](0020-language-separation.md) (active language).

## Decision

1. The article view already leaves the third grid column empty on wide screens (≥84 rem / 1344 px) to
   keep the article centred between the heading navigator and the window edge. That column now holds
   **the article's own tags**: a small heading (`Etiquetas` / `Tags`) and one chip per tag.
2. Each chip links to the tag's search **in the active language** (`/<lang>/search/?q=<tag>`) and shows
   how many articles of that language carry the tag (`buildTagIndex` over the filtered articles).
3. When the right column does not exist (below 84 rem) the same tags appear **under the article**, after
   the previous/next pager. `ArticleTags` is rendered in both places and CSS displays exactly one, so a
   screen reader hears the tags once.
4. An article without tags renders nothing — no empty heading.
5. Styling uses the existing `.tag-chip` / `.index-group-count` classes, so the home cloud and the
   article panel look the same.

## Verification

- `ArticleTags.test.tsx`: tags and counts, links in the active language, nothing for an untagged
  article. `App.language.test.tsx`: the `/es/` article's chips link to `/es/search/…`, the `/en/` one's
  to `/en/search/…`.
- Headless Chromium: at 1360 px the panel is visible at the right (4 chips for the AppImage article)
  with the inline copy hidden; at 1024 px the panel is hidden and the inline copy shown; English
  article links to `/en/search/…`.
- `npm run lint`, `typecheck`, `format:check`, `test` (534) and `build` (263 pages) pass.
