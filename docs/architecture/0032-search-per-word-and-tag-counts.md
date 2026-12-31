# 0032. Per-word occurrences and tag counts in search results

- **Status:** accepted — amended by [ADR 0033](0033-search-line-previews.md): matching, counts and lines now read the same cleaned readable text, and results preview matching lines; the history below is kept as written
- **Date:** 2026-12-31
- **Context:** ADR 0031 showed one total per result (`N veces`). The author asked to change how it works:
  with several words — e.g. searching `hunspell diccionario` — each result must show the count for
  every searched word and whether that word is in the tags, like:

  ```text
  hunspell (3)   tag (1)
  diccionario (2)   tag (0)
  ```

  The total hid which word appeared how often and whether a match came from a tag.

## Decision

1. **`SearchResult.wordCounts: SearchWordCount[]` replaces `occurrences: number`.** Every entry is
   `{ word, text, tags }`:
   - `word` is the word as the visitor typed it (the first time it appears in the query); rows keep
     the typed order. Each distinct word is listed once (`linux linux` gives one row).
   - `text` is how many times the word occurs in the entry's text: title, description and body —
     with the title counted once, because the body usually starts with the same level-one heading
     (`firstHeading`). Tags are **not** part of `text`.
   - `tags` is how many of the entry's tags contain the word (accent- and case-insensitive substring,
     like the search): `0` when none does, `2` when two tags do. A word that matches only a tag is
     shown as `palabra (0)  tag (1)`.
2. **Same matching, same order.** The rules of ADR 0031 stay: every word is required (AND), title >
   tag > description > body and whole word > prefix > substring for the score, the manifest order for
   ties. The breakdown is a display aid only. `tag:` filters are not text words: they add no row, so
   a tag-only query (`?q=tag:linux`) and a tag list (`?tag=linux`, built with `articlesWithTag`) have
   `wordCounts: []` and show no breakdown. Counts are computed only for the returned results (after
   `limit`). The totals are no longer shown: any total is `text + tags`.
3. **One component, two places.** `SearchWordCounts` (`src/components/SearchWordCounts.tsx`) renders
   one line per word: the word in bold, `(text)`, and `tag (tags)` spaced to its right. `SearchView`
   shows it between the summary and the meta line; the header dropdown shows it after the title,
   before the meta line. The old blue total pill and the `occurrencesOne` / `occurrencesMany` texts
   are gone; the styles are `.search-word-count*` in `src/index.css` using `--text-primary` and
   `--text-secondary` (contrast already covered by `theme.test.ts`). The rows are plain text inside
   the result link, so assistive technology reads them with the result. The help note now explains
   the `palabra (n)  tag (n)` format.
4. **Zeros are information.** `tag (0)` is shown explicitly, as in the requested example; the same
   goes for `palabra (0)` when the match came from a tag. A word repeated in the query is not listed
   twice; the first typed form is kept for the label. `HeaderSearch` keeps recomputing its results on
   the body-load re-render, so `text` includes the body once its chunk arrives.

## Verification

- `src/core/content/manifest.test.ts` (search, 26 tests in the file): per-word text and tag counts
  (H1 counted once; description and body counted; tags separate), typed words and order, `tag (0)`
  and two matching tags, a word only in tags (`text: 0, tags: 1`), title from the file name, accents
  and case, substring (`app` / `image` in `AppImage`), a repeated query word listed once, `tag:`
  filters add no row, and a tag-only query has no breakdown.
- `src/components/SearchView.test.tsx` (6 tests): `hunspell (5) tag (1)` / `hunspell (1) tag (0)`,
  two words `linux (3) tag (0)` / `debian (2) tag (0)`, typed order (`DICCIONARIO` before `Hunspell`),
  a word only in tags (`(0) tag (1)`), no total badge, English rows, and no breakdown on `?tag=`.
- `src/components/HeaderSearch.test.tsx`: the dropdown shows `gimp (1) tag (1)`, `go (1) tag (0)` and
  one row per word for `go texto`.
- `src/styles/theme.test.ts`: word in `--text-primary`, counts and `tag (n)` in `--text-secondary`
  on the background; both schemes meet AA.
- Headless Chromium on the built site: `?q=hunspell` → `hunspell (6) tag (1)`, `(9) tag (1)`,
  `(4) tag (0)`, `(3) tag (0)`, `(3) tag (0)`, `(31) tag (0)`, `(2) tag (0)`;
  `?q=hunspell+diccionario` → `hunspell (9) tag (1)` / `diccionario (31) tag (1)`,
  `hunspell (6) tag (1)` / `diccionario (2) tag (0)`; `?q=linux+debian` → `linux (16) tag (1)` /
  `debian (11) tag (1)`; the header dropdown shows the same rows; `?tag=linux` has none; English
  shows the same format with `dictionary`; mobile 390×844 has no overflow; the dark theme uses the
  text colours; no console errors.
- `npm run format:check`, `lint`, `typecheck`, `test` (67 files, 621 tests) and `build` (996 pages)
  pass.
