# 0031. Occurrence counts in search results

- **Status:** accepted — amended by [ADR 0032](0032-search-per-word-and-tag-counts.md): the single total became a per-word breakdown with tag counts; the history below is kept as written
- **Date:** 2026-12-31
- **Context:** the author asked that each search result show, in numbers, how many times the
  searched word (or words) appear in the entry: searching `hunspell` should show how many times it
  repeats in each result, and with two or more words, how many times those words appear in the
  pages of the results. Search already returned a score and the fields a query matched in, but
  nothing about frequency.

## Decision

1. **`SearchResult.occurrences`.** `src/core/content/search.ts` adds the number of non-overlapping
   occurrences of the query's text words in the entry. It uses the same `normalizeForSearch`
   matching as the search (case- and accent-insensitive; substring, so `unspell` counts inside
   `hunspell`) over the same fields the search looks at: title, tags, description and body. The
   title is usually the page's level-one heading and the body already contains that heading, so it
   counts once: the title is added separately only when the body's first heading differs from it
   (or the body has no heading, e.g. a title taken from the file name).
2. **Several words, repeated words and `tag:`.** Add up every searched word: `linux debian` is the
   `linux` occurrences plus the `debian` occurrences. Each distinct word counts once (`linux
linux` is not doubled). `tag:` filters are not text words and add nothing; a tag-only query
   (`?q=tag:linux` or a tag list) reports `occurrences: 0` and shows no number. A word matched only
   as a substring still counts at least once, because the count uses the search's own matching.
3. **A display aid, not a ranking factor.** Matching (every word is required), scoring (title >
   tag > description > body; whole word > prefix > substring) and the order stay exactly as they
   were. Counts are computed only for the results actually returned, after `limit`: a common word
   can match hundreds of articles, and the header asks for six.
4. **Where the number appears.** A small badge is the first item of each result's meta line:
   `7 veces` / `7 times` (`occurrencesOne` / `occurrencesMany` in `src/i18n/texts.ts`; singular
   `1 vez` / `1 time`), in the full search screen (`SearchView`) and in the header dropdown
   (`HeaderSearch`). It uses the existing `--surface` and `--link-color` tokens (contrast checked
   in `theme.test.ts`) and sits inside the result link, so assistive technology reads the number
   with the result. The search help note now says that the number counts how often the searched
   words appear; tag lists and tag-only searches show no badge. `HeaderSearch` no longer memoises
   its results: bodies load lazily and fill the articles in place, so recomputing on the re-render
   is what lets both body matches and counts include the body when its chunk arrives.
5. **What the count covers.** Title (once), tags, description and body — the entry as the search
   sees it, not only the rendered prose. The body is lazy, so counts include it as soon as its
   chunk loads, a moment after the search screen or the header search first asks for it; until
   then they reflect the title, tags and description. This ADR is the place to change if the
   counting rule or the searched fields change.

## Verification

- `src/core/content/manifest.test.ts` (search): title counted once across title and H1; title from
  the file name when the body has no heading; accents and case ignored; several words added
  (`linux debian` = 5); repeated query word counted once; `tag:` filters not counted and tag-only
  queries zero; substring counted as the search matches (`app` / `image` in `AppImage`).
- `src/components/HeaderSearch.test.tsx`: `2 times` for `gimp` (title + tag), `1 time` for `go`,
  `2 times` for `go texto` (title + body) in the dropdown.
- `src/components/SearchView.test.tsx`: `6 veces` / `1 vez` for `hunspell`, `5 veces` for `linux
debian`, English `6 times` / `1 time`, and no number on a `?tag=` list.
- `src/styles/theme.test.ts`: the badge (`--link-color` on `--surface`) meets WCAG AA in both
  themes.
- Headless Chromium on the built site: `/es/search/?q=hunspell` shows 7, 10, 4, 3, 3, 31 and 2 veces
  (the first article's seven matches the raw `hunspell` count in its Markdown file), the header
  dropdown shows the same numbers, `linux debian` shows 29 veces in its first result, the tag list
  `?tag=linux` shows no badges, English shows `7 times` / `10 times`, the dark badge uses the link
  colour and the mobile view has no horizontal overflow; no console errors.
- `npm run format:check`, `lint`, `typecheck`, `test` (67 files, 618 tests) and `build` (996 pages)
  pass.
