# 0027. The site's name in the header

- **Status:** accepted — implemented in Phase 31
- **Date:** 2026-12-28
- **Context:** the author asked to replace the header's «MDHoriZon» with «Proyecto Facilitar el Software
  Libre en el Ecuador», left-aligned on two lines and a little smaller so the header keeps its height,
  linking to `https://wachin.github.io/MDHoriZon/`; on a phone only the initials «PFSLE».

## Decision

1. A `SiteTitle` component renders the name: `<span class="site-title-full">` with the two lines
   (`<br>`), and `<span class="site-title-short">PFSLE</span>`. Below 40 rem (the phone breakpoint used
   by the mosaic) the full name is `display: none` and the initials show; from 40 rem the reverse. Both
   texts are real text; no image.
2. `font-size: 1.125rem; line-height: 1.15; font-weight: 700` — 41.4 px for two lines, the height the
   old single 1.5 rem line had (1.7 line-height). `white-space: nowrap` on the full name keeps it at
   two lines. The header is left-aligned: the `@media (min-width: 84rem)` rule that capped `.page-header`
   at the 64 rem layout width is removed, so the name starts where «Artículos» does.
3. The link goes to `base` (the deployment root) in both languages, as the author asked —
   `https://wachin.github.io/MDHoriZon/`, which shows the Spanish home. `aria-label` is
   «PFSLE — Proyecto Facilitar el Software Libre en el Ecuador» and `title` the full name, so the
   accessible name contains the visible text in both layouts.
4. Scoped to the header: `SITE_NAME` (page titles «— MDHoriZon», `og:site_name`, the PWA manifest) is
   unchanged. Changing the brand in the document titles would be a separate decision.

## Verification

- `SiteTitle.test.tsx`: link to the root, title and aria-label, two lines with `<br>`, the initials.
  `App.language.test.tsx`: the site name links to `/` in the English home (root in tests) and the full
  name and initials are present.
- Headless Chromium on the built site: 1360/1511/768 px → full name on 2 lines at 18 px, initials
  hidden, name x equal to «Artículos» x, header 65 px high; 390 px → «PFSLE» visible, full name hidden;
  the link is `/MDHoriZon/`.
- `npm run lint`, `typecheck`, `format:check`, `test` (563) and `build` (268 pages) pass.
