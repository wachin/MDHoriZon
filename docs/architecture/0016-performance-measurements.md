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
