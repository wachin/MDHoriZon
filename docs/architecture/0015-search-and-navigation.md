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

## Update — the header search (22 December 2026)

The author asked for the Ask Ubuntu pattern: a small search box **always in the header** that you type
into directly, with a panel dropping down below it instead of a separate page taking over.

- `HeaderSearch` sits in the page header on every page. Focused and empty, its panel explains what the
  query understands (every word must appear, `tag:<name>`, accents and case ignored). As you type it
  lists up to six live matches with the matched words marked, each linking straight to the article;
  **Enter** or "See all results" goes to `/search/?q=…` for the full list.
- The query gained the `tag:<name>` operator (`searchArticles`), accent- and case-insensitive like the
  rest; `tag:debian gimp` combines it with words.
- Escape and a click outside close the panel; the layout uses only theme variables.

## Update — scroll position handling (29 December 2026)

- **A page that opens starts at its top** (`scrollToTop` in `src/core/navigation/scroll.ts`, called from
  `App` on every pathname change whose route is not an article) — instant, never animated. Following
  "More information" in the cookie notice from the bottom of a phone screen now shows the privacy
  policy from its beginning.
- **An article is the exception**: `ArticleView` restores the saved reading position of that article
  (and opens at the top when there is none), so the general scroll never fights the reader's own one.
  Only the pathname is watched, so typing `?q=` in the header search does not move the page.
