# 0034. Exact-word search with double quotes

- **Status:** accepted — implemented after Phase 35, requested by the author; extends the query rules of [ADR 0031](0031-search-occurrence-counts.md)–[ADR 0033](0033-search-line-previews.md)
- **Date:** 2026-12-31
- **Context:** the author asked that a word between double quotes search only that exact word:
  `jack` currently also matches `qjackctl`, so `"jack"` should not; `"JACK"` must be recognised as the
  same word as `"jack"`; and the search tutorial should explain it.

## Decision

1. **Quoted words in the query parser.** `parseQuery` in `src/core/content/search.ts` now scans the
   query character by character instead of splitting on whitespace: straight double quotes
   (`"jack"`) and typographic quotes (`“jack”`) mark an **exact** word; an opening quote without a
   closing one is exact to the end of the query (`"jack`); a quoted group with several words
   (`"jack audio"`) makes each of them exact; empty quotes are ignored. Quoted text is never a
   `tag:` operator: `tag:linux` stays a tag filter, while `"tag:linux"` is a literal exact word.
   A word written both plain and quoted (`jack "jack"`) is treated as exact; repeated words are
   listed once in the breakdown, as before, and the row keeps the form first typed (`"JACK"` shows
   `JACK (n)`).
2. **What "exact" means.** A normalized (lowercased, accent-free) occurrence is a whole word when
   the character before it and the character after it are not Unicode letters or digits
   (`[\p{L}\p{N}]`). So `"jack"` matches `jack`, `Jack`, `JACK`, `(jack)`, `jack's` and
   `jack_audio`, and does **not** match `qjackctl`, `jack2` or `jacks`. Case and accents are
   ignored exactly as in the rest of the search (`"JACK"` = `"jack"`; `"guia"` matches `guía`).
   Unquoted words keep the old substring/prefix matching, so plain `jack` still finds `qjackctl`.
3. **Applied everywhere the query is used.** The shared helpers `searchTerms(query)` and
   `findTermMatches(foldedText, term)` define the rule once:
   - matching and scores (`scoreField`): an exact term only accepts whole-word occurrences (a field
     equal to the word scores as before; a whole-word match gets the field weight ×2), with the
     same weights and order as before;
   - `wordCounts`: `text` counts whole-word occurrences in title (once), description and body;
     `tags` counts the tags that contain the whole word (`qjackctl` is not a tag match for `"jack"`);
   - `matchedLines` and `selectLines`: a line is a preview for an exact word only when it contains
     the whole word, so `qjackctl` lines are not previewed for `"jack"`;
   - `highlightText`, `snippetAround` and `excerptAround`: only exact occurrences are marked and
     the excerpt/snippet centres on them — `qjackctl`'s inner `jack` is not highlighted for
     `"jack"`; a line with both words still shows them both.
     The `tag:` filter is unaffected, and `jack` (unquoted) behaves exactly as in ADRs 0031–0033.
4. **The tutorial.** The header search's "How to search" panel (`HeaderSearch`) gains a fourth
   hint, `hintExact`, in both languages: `"jack" — solo la palabra exacta: jack, no qjackctl;
"JACK" es lo mismo que "jack".` (English: `"jack" — only the exact word: jack, not qjackctl;
"JACK" is the same as "jack".`). The hint grid becomes two columns on desktop so the four hints
   read 2×2, and one column on phones. The panel keeps its other hints, the counts/lines note, and
   the same behaviour on focus and Escape.

## Verification

- `src/core/content/manifest.test.ts`: `jack` matches both the Jack and Qjackctl entries and
  `"jack"` only the Jack one; `"JACK"` gives the same result and the typed row; curly quotes and an
  unclosed opening quote; plain + quoted duplicates become exact; whole-word boundaries
  (`jack`, `Jack`, `(jack)`, `jack's`, `jack_audio` match; `qjackctl`, `jack2`, `jacks` do not);
  exact counts and exact tag counts (`jack (0) tag (2)`); several quoted words; `tag:audio "jack"`;
  quoted `"tag:audio"` is literal; `""` matches nothing; exact preview lines and selection.
- `src/core/content/highlight.test.ts`: `"jack"` marks `jack`/`JACK` but not the `jack` inside
  `qjackctl`; plain `jack` still marks all three; excerpts and snippets centre on the exact match.
- `src/components/HeaderSearch.test.tsx`: the tutorial shows the exact-word hint in English and
  Spanish, plain `jack` lists both entries, `"jack"` and `"JACK"` only the whole-word one.
- `src/components/SearchView.test.tsx`: the results page for `"jack"` shows only the Jack entry,
  `jack (3) tag (1)`, its preview line, and marks only `jack` and `JACK`; `"JACK"` shows
  `JACK (3) tag (1)` and the same entry.
- Headless Chromium on the built site: `?q=jack` → 20 articles; `?q="jack"` → 17 (the three that
  only had `qjackctl` are gone); `?q="JACK"` → the same 17, first row `JACK (43) tag (1)`; the price
  line of the FL Studio result (`JACK y QjackCtl`) highlights `JACK` but not `QjackCtl`; the
  tutorial shows the Spanish hint; the header dropdown with `"JACK"` shows the same rows; mobile
  390×844 has no overflow; no console errors or warnings.
- `npm run format:check`, `lint`, `typecheck`, `test` (67 files, 643 tests) and `build` (996 pages)
  pass.
