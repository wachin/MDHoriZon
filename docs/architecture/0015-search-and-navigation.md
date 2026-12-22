# 0015. Search, navigation and the reader's own data

- **Status:** accepted — implemented in Phase 13
- **Date:** 2026-12-22
- **Context:** Phase 13; builds on the content model (ADR 0009) and the loader (ADR 0012)

## Decision

1. **A search screen at `/search/` with the query in the address (`?q=`),** so a search can be linked to and
   the back button walks through them. Matching is the existing `searchArticles` (AND semantics, accent- and
   case-insensitive, title > tag > description > body); the result marks the matched words as `<mark>`
   elements built from text parts — never HTML — with a snippet around the first match.
2. **Previous/next at the end of an article**, derived from `readNavigation` in manifest order.
3. **The bottom of an article with nothing related shows the newest articles, headed "Latest articles"** —
   the open question from the related-articles work; the label says what the row is.
4. **The reader's own data stays in this browser**: reading position per article, recently read, and
   bookmarks, in one `localStorage` store (`mdhorizon:reading`) behind a small external store, guarded for
   private mode, a full quota and no storage at all. Nothing is sent anywhere.
5. **Tags are a filter, not a category tree**: the index shows a tag cloud from `buildTagIndex`, each chip
   opening the search for that tag.
