# 0026. Privacy and cookies page and the footer's legal line

- **Status:** accepted — implemented in Phase 30
- **Date:** 2026-12-28
- **Context:** the author asked for «© 2027 Washington Indacochea Delgado · GPL-3.0 | Privacidad y
  cookies» under the footer icons, and for the privacy page to work like the one in strings-of-heaven
  (`/privacy`). Follows [ADR 0020](0020-language-separation.md), [ADR 0010](0010-media-and-embeds.md)
  (YouTube only on play), ADR 0023 (Disqus) and ADR 0019 (the AdSense slot).

## Decision

1. **The privacy page is a fixed page, not an article.** Its Markdown lives in `src/privacy/privacy.es.md`
   and `privacy.en.md` — outside `content/`, so it is not listed in the home, the tags or the search and
   gets no comments and no history block. It renders through the same `MarkdownRenderer` and sanitizer.
2. **Routes**: `languagePrivacyPath` gives `/es/privacy/` and `/en/privacy/`; `resolveRoute` also answers
   `/privacy/` as the Spanish page (`root: true`), like `/`, without being a sitemap page; the head's
   canonical always points at the language page, and the alternates are the privacy pages (not the
   homes). The language switcher goes from one privacy page to the other.
3. **The text describes the real site**: no cookies of its own; the language is in the URL; local storage
   `mdhorizon:theme` (theme) and `mdhorizon:reading` (recently read, position, bookmarks); the service
   worker's offline cache; third parties that may set cookies or see the IP: Disqus (articles only),
   Google AdSense (script site-wide, ad space on the home), GitHub Pages, and YouTube only on play;
   social links only on click; no own analytics; contact email and GitHub; GPL-3.0; last-updated date.
   If a third party is ever removed or added, this page must change with it.
4. **The footer line** (under the icons) is `© 2027 Washington Indacochea Delgado · GPL-3.0 |` followed by
   an `AppLink` to the active language's privacy page; both strings come from the dictionary
   (`footerCopyright`, `privacyLink`) so the English page says “Privacy and cookies”.
5. The sitemap gains the two language privacy pages through the new `extraPages` argument of
   `buildSitemap` (`siteInfo().pages`); the deploy publishes the root alias too.

## Verification

- `PrivacyPage.test.tsx` (English and Spanish policies, services named, mailto link),
  `Footer.test.tsx` (legal line, privacy link per language), `App.language.test.tsx` (routes, titles,
  canonical, no history/comments, footer link, switcher between privacy pages) and `head.test.ts`
  (privacy canonical, privacy alternates, sitemap extra pages).
- Headless Chromium on the built site: `/es/privacy/` and `/en/privacy/` render their titles, four
  sections and the footer line; canonical `/es/privacy/`; switcher to `/en/privacy/`; no history or
  comments; sitemap has the two privacy URLs (not the root alias); 268 prerendered pages.
- `npm run lint`, `typecheck`, `format:check`, `test` (562) and `build` pass.
