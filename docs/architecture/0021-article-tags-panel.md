# 0021. The site's tags in the article's right-hand panel

- **Status:** accepted — implemented in Phase 25
- **Date:** 2026-12-27
- **Context:** the author asked that any article, in Spanish or in English, show the tags in the
  right-hand panel — not only the article's own tags but **the whole cloud**, the same one the home
  page shows. Follows [ADR 0019](0019-home-mosaic-and-sidebar.md) and
  [ADR 0020](0020-language-separation.md).

## Decision

1. The tag cloud became one component, `TagCloud`, shared by the home sidebar and the article page:
   every tag in use in the active language, most used first, each chip linking to that tag's search in
   that language with the count of articles that carry it; the first 45 tags and "See more…" for the
   rest. No second implementation to keep in agreement.
2. The article view's third grid column on wide screens (≥84 rem / 1344 px) — previously empty space
   that kept the article centred between the heading navigator and the window edge — now holds that
   cloud with its "Etiquetas" / "Tags" heading.
3. Below 84 rem the column does not exist; the same cloud appears **under the article**, after the
   previous/next pager. The markup exists twice and CSS displays exactly one, so a screen reader hears
   the cloud once.
4. Articles carry `tags` in frontmatter for filtering; the panel is about browsing the site's tags, not
   about repeating that frontmatter.

## Verification

- `TagCloud.test.tsx`: every tag with its count and link, active language, 45 then "See more…" → 50.
- `App.language.test.tsx`: on a Spanish article the panel lists more than ten chips, all linking to
  `/es/search/…` including the common `linux` tag; the English article does the same with `/en/search/…`.
- Headless Chromium on the built site: at 1360 px the article's right panel shows the cloud (45 chips)
  and the inline copy is hidden; at 1024 px the panel is hidden and the cloud is under the article;
  links follow the article's language.
- `npm run lint`, `typecheck`, `format:check`, `test` (534) and `build` (263 pages) pass.
