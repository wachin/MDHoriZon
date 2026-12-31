# 0033. Readable text and matching-line previews in search results

- **Status:** accepted — implemented after Phase 35, requested by the author; amends [ADR 0032](0032-search-per-word-and-tag-counts.md)
- **Date:** 2026-12-31
- **Context:** after the per-word counts of ADR 0032, the author asked for a more modern search result: instead of only the description, show lines from the entry where the searched words appear — up to four per result, a line containing several searched words shown once with all of them highlighted, and a **Show more** option when there are more lines. The goal is to understand what an entry contains before clicking it. The author asked first whether this was possible; the agreed design is four lines per result (not four per word), previews only on the full search screen, and counts and lines read from the same cleaned text so they agree.

## Decision

1. **Readable text.** `src/core/content/search.ts` reduces Markdown to what a reader sees before
   matching, counting or previewing: HTML comments and tags are removed (autolinks included);
   images are dropped with their targets; links and reference links keep their label; reference
   definitions, horizontal rules and URL-only lines go; inline code keeps its text (backticks
   removed); strong/emphasis markers are removed and escaped punctuation restored; bare URLs are
   dropped; tables become their cells separated by `·` (separator rows skipped); blockquote, list
   and task markers are removed; headings lose their `#` markers; the first level-one heading is
   dropped when it is the title the result already shows; fenced-code lines are kept verbatim;
   lines without letters or numbers and empty lines are skipped. The cleaning is cached per article
   in a `WeakMap` keyed by its body/title/description, because `loadAllBodies` fills `article.body`
   in place.
2. **One text for matching, counts and lines.** `fieldsOf` now searches the cleaned title,
   tags (as before), cleaned description and cleaned body; a word that only lives inside a URL or
   an image target is no longer a match. `text` in `wordCounts` counts the cleaned title (once),
   description and body, and `tag (n)` still counts the tags containing the word. Matching rules,
   scoring, order and the `tag:` filter are unchanged. Counts that included URL text drop
   accordingly: on the real library, `diccionario` in the first `hunspell diccionario` result went
   from 30 to 29 and `hunspell` from 31 to 30 in the LibreOffice article; the number now agrees
   with the readable lines.
3. **Preview lines.** `matchedLines(article, query)` returns the cleaned lines containing at least
   one searched word: the description first (when it matches), then the body in order; the title's
   own heading is not repeated; a line matching several words appears once; identical lines are
   deduplicated. A word that matches only the title or the tags yields no lines, and the result
   keeps the description as context (`snippetAround`) instead of an empty block.
   `selectLines(lines, query, limit = 4)` chooses the preview: first the first line of each searched
   word (so every word with a line is represented), then the earliest remaining lines, returned in
   document order. The lines left out are the count in **«Mostrar más (N)» / «Show more (N)»**.
4. **The interface.** A new `SearchResultItem` renders each result of `SearchView`: title, the
   per-word counts, the preview lines (all searched words marked with `mark`, including when a line
   contains several), the meta line, and — outside the result link, so it expands without
   navigating — the «Mostrar más» button (`aria-expanded`; when open it reads «Mostrar menos» and
   shows every matching line). The expansion is per result and resets when the query changes (the
   item key includes the query). Long lines are cut around the matches by
   `excerptAround(text, query, max = 220)` in `src/core/content/highlight.ts`: matches that fit are
   all kept, otherwise the excerpt follows the first; an ellipsis marks the cut side and the cut
   snaps to a space when that does not lose a match. The header dropdown keeps its compact design
   (title, counts, description summary) and shows no lines. Styles are `.search-result-lines`,
   `.search-result-line` (`--text-secondary`, `.875rem`) and `.search-result-more` (`--link-color`,
   aligned with the result body); `mark` keeps its existing style.
5. **Help text.** The search hints now say each result lists every searched word as
   `palabra (n) tag (n)` and shows up to four matching lines, with «Mostrar más» for the rest.

## Verification

- `src/core/content/manifest.test.ts`: readable-text cleaning (links keep their label, URLs and
  images and bare URLs do not match or count, code and list lines kept), headings/tables/quotes and
  URL-only lines in previews, description first and repeated body lines deduplicated, no lines when
  the words only match title/tags, and `selectLines` covering every word with shared lines once in
  document order.
- `src/core/content/highlight.test.ts`: `excerptAround` keeps short lines whole, cuts long ones with
  ellipses around the match, keeps both searched words when close, and handles a match at the start.
- `src/components/SearchView.test.tsx`: four preview lines with counts above, shared-line marks for
  both words, «Mostrar más (2)» outside the link with `aria-expanded`, expansion to all lines and
  «Mostrar menos», description fallback for a tag-only result, and no button when the lines fit.
- `src/components/HeaderSearch.test.tsx` (unchanged behaviour): compact counts without lines.
- Headless Chromium on the built site: `?q=hunspell+diccionario` → first result
  `hunspell (9) tag (1)` / `diccionario (29) tag (1)`, four lines (description, two prose lines,
  `~/.hunspell_es`), `Mostrar más (27)` → 31 lines and `Mostrar menos`; second result four lines and
  no button, with the shared lines marking both words; `?q=hunspell` shows clean prose, code and
  list lines; the header dropdown has counts and no lines; `?tag=linux` has neither counts nor
  lines and keeps the description; mobile 390×844 has no horizontal overflow; dark theme keeps the
  contrast; no console errors or warnings.
- `npm run format:check`, `lint`, `typecheck`, `test` (67 files, 633 tests) and `build` (996 pages)
  pass.
