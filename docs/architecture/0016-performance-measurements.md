# 0016. Performance: what was measured, and what it says to do next

- **Status:** accepted — Phase 14, measured; the big split is the remaining work
- **Date:** 2026-12-22
- **Context:** Phase 14; follows [ADR 0012](0012-content-loading.md)

## Measurements (built site, 22 December 2026)

| What                                               | Value                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------- |
| Initial JS (entry, linked by the prerendered HTML) | **2 262 KB raw · 743 KB gzip**                                            |
| Initial CSS                                        | 54 KB · 12 KB gzip                                                        |
| Markdown documents                                 | 134 · **1 278 KB** total · largest 66 KB · median 7 KB                    |
| Content assets (images)                            | 182 files · **54.9 MB** total · largest 1.9 MB · **46 files over 500 KB** |
| Entry contains article text                        | **yes** — the whole Markdown library is in the entry chunk                |

What is already lazy (measured by the fact those chunks are _not_ linked from the HTML): Mermaid and its
diagram chunks, KaTeX (253 KB), the highlight chunk. Mermaid has been loaded with a dynamic `import()` since
Phase 6. `rehype-highlight`'s language subset was tested in Phase 4 and changed nothing (the build is the same
either way — recorded in `src/core/markdown/plugins.ts`), so it stays as it is.

## The finding, and the fix made now

`ArticleView` subscribes to the reading-state store (bookmark, saved scroll position). Every save — every
200 ms while scrolling — re-rendered the whole article and re-ran the Markdown pipeline on the same text.
`MarkdownRenderer` is now memoised: its props (the body string, the document URL) do not change while
scrolling, so the pipeline no longer runs again. That is "avoid re-rendering unchanged articles", done with
one `memo()` and no behaviour change.

## What the numbers say to do next (not done in this change)

1. **Take the Markdown out of the entry chunk.** 1 278 KB of the 2 262 KB entry is article text. The design is
   recorded in ADR 0012: a generated metadata manifest (title, description, tags, date, cover, path — no body)
   for the index, related articles and search, plus **one chunk per article** loaded on demand, and a separate
   on-demand chunk of bodies for the body search. Expected entry: roughly 900 KB raw (~250 KB gzip).
2. **Images are the bigger weight by far** (54.9 MB, 46 files over 500 KB). The default cover went from PNG to
   WebP for an 88 % saving; the content images are the same kind of photo, and converting them is content work
   with the author's decision.
3. **Offline library startup** and **low-end Android hardware** cannot be measured yet: the offline library is
   Phase 17 and no device is attached to this work. Their tasks stay open rather than ticked on a guess.

## Result — the split (same day)

`import.meta.glob` no longer runs eagerly. A Vite plugin (`contentManifestPlugin` in `vite.config.ts`)
serves `virtual:content-manifest`: **metadata only** in the client build, full articles in the SSR build
and in dev/tests. Bodies are one chunk per document, loaded when an article opens (`loadArticleBody`),
plus one lazy `virtual:content-bodies` chunk for body search, fetched only when the search box is used.
`main.tsx` loads the current article's body before hydration, so the hydrated tree matches the static
HTML; `ArticleView` loads the body on client-side navigation.

|                          | before                 | after                      |
| ------------------------ | ---------------------- | -------------------------- |
| Initial JS               | 2 262 KB · 743 KB gzip | **1 072 KB · 322 KB gzip** |
| Initial CSS              | 54 KB · 12 KB gzip     | 54 KB · 12 KB gzip         |
| Bodies chunk (on demand) | —                      | 1 308 KB · 451 KB gzip     |

Headless Chromium on the built site: article page renders (8 668 chars of body), a different article
opened by client-side navigation shows its own body (11 668 chars), search returns 11 results, **zero
runtime errors**.

Two things had to change with it: related-article words now come from title, tags and description
(metadata the client has) instead of the opening paragraph, so the server-rendered row and the hydrated
one agree; and `OfflineStatus` read `navigator.onLine` during the prerender — Node 21+ has a global
`navigator` whose `onLine` is undefined, so every static page said "Offline — showing the saved copy"
and the browser hydrated a mismatch. It is now `useSyncExternalStore` with an "online" server snapshot.

## Images: WebP (22 December 2026, author's decision)

The author asked to reduce the very large images and chose WebP for every raster image. `tools/images-to-webp.mjs`
does it reproducibly: `.jpg/.jpeg` → WebP quality 82; `.png` → lossless WebP when it stays under 500 KB (UI
screenshots keep their text pixel-perfect), otherwise WebP quality 90 (the photo-like covers); `.webp` and
`.svg` untouched; a file is replaced only when the result is smaller; references in the Markdown follow the
extension.

**137 images converted, 49.6 MB → 10.7 MB (~78 % less)**, 88 references rewritten in 50 articles; 11 references
were already broken (files never committed) and stay as they are. Content tests, the build and the 134
prerendered pages pass. WebP needs Safari 14+ / iOS 14+ / a modern Android WebView — the baseline this project
already targets; there is no JPEG fallback.
