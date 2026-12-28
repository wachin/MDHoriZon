# 0019. The home page: newest first, a mosaic, and the sidebar

- **Status:** accepted — Phase 23
- **Date:** 2026-12-22
- **Context:** the author asked for newest-first browsing, a paged mosaic and a right sidebar with an ad and
  a tag cloud.

## Decision

1. **Newest first, flat.** The order is `newestFirst` (in `manifest.ts`): the article's date from its
   folder, newest first; entries without a date after the dated ones; title as the tie-break. The
   programme grouping is gone from the home page — the programme still shows on each card's meta line.
2. **Fifty per page.** The page renders 50 cards; "See more…" adds the next 50 (134 today → 50 + 50 + 34).
   Everything is already in the browser's metadata manifest, so this is a slice, not a fetch.
3. **A mosaic that adapts**: 3 columns on small screens, 4 at 48 rem, 5 at 56 rem, and from 64 rem
   `auto-fill` of 10 rem tracks — as many as fit beside the sidebar. Checked in headless Chromium: 3
   columns at 390 px, 4 at 820, 5 at 960, 6 at 1440, no horizontal overflow.
4. **The right sidebar** holds the **AdSense slot** and the **tag cloud** (top 45 tags with counts; "See
   more…" reveals the rest — 52 tags today). Below 64 rem it stacks under the mosaic.
5. **The ad is one manual AdSense unit** (`AdSlot`), not Auto ads: the head loads `adsbygoogle.js` with the
   publisher ID (`ca-pub-4863216121197821`) for the site verification, and the unit renders only when the
   build provides a slot id in `VITE_ADSENSE_SLOT` (a repository variable in the deploy workflow). Without
   it the sidebar shows no ad and no empty box — no fake slot, no layout shift.
6. The "Recently read" and "Bookmarks" strip stays above the mosaic.

## Update — the number of cards per row

The author asked for 4 cards per row on the 1360×768 monitor (5 were showing at the browser's usual
90 % zoom, about 1511 CSS px) and 2 per row on a phone (3 were showing), so the covers read larger.

- The grid is fixed per breakpoint instead of `auto-fill` at 13 rem: **2** columns below 40 rem, **3**
  from 40 rem, **4** from 84 rem (the 1360 monitor and its zoomed viewport are below the next step),
  **5** from 100 rem and **6** from 120 rem. The sidebar and `#root` rules are unchanged.
- Measured in headless Chromium on the built home page: 390 px → 2 columns (165 px cards), 768 px → 3,
  1024/1280 px → 3, 1360 px → 4 (235 px), 1511 px → 4 (273 px), 1600 px → 5, 1920 px → 6.
