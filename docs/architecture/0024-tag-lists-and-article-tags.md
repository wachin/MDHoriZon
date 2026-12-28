# 0024. A tag lists its articles; the article's own tags replace Save

- **Status:** accepted — implemented in Phase 28
- **Date:** 2026-12-27
- **Context:** the author asked that clicking a tag show only the articles that carry it (it opened a
  text search that matched many), and that the article's header show its tags instead of the Save
  button. Follows [ADR 0021](0021-article-tags-panel.md) and [ADR 0020](0020-language-separation.md).

## Decision

1. **A tag chip links to `?tag=<tag>`**, not `?q=`. `TagCloud` (home and article panel) and the new
   `ArticleTags` (article header) build the link with `tagSearchHref`.
2. **`SearchView` understands `?tag=`**: it lists `articlesWithTag(articles, tag)` — whole tag,
   accent- and case-insensitive (the same normalization as the text search, so `diseño gráfico` matches
   `Diseño Gráfico`) — in the active language's articles. On a tag view the `q` parameter is ignored
   (the URL carries the tag); the search box still works and submitting it goes to a plain `?q=`
   search. The count message names the tag in the active language.
3. **Multi-word tags are ordinary tags**: YAML allows a plain scalar with spaces, the tag index groups
   by the lower-cased tag, the chips show it as written, and the tag link percent-encodes it.
4. **The article's header shows its own tags** (`ArticleTags`: chips with their counts, linking to the
   tag lists) in the place of the Save button. The Save/bookmark button and its styles are removed;
   the reading-state store still holds bookmarks from before and the home page still lists them, but
   the UI no longer adds new ones.
5. **Content**: the Vectorcraft article's tags are normalized to `vectorcraft`, `diseño gráfico`,
   `fuentes tipográficas` (same wording, lowercase like the rest of the library); its English
   counterpart gets `vectorcraft`, `graphic design`, `fonts` instead of the stale ubuntu/linux/macos.

## Verification

- New `search.test.ts` (articlesWithTag: whole tag, case/accent-insensitive, no partial matches),
  updated `TagCloud.test.tsx` (links to `?tag=`), `App.language.test.tsx` (a tag list equals the tagged
  articles in that language, a two-word tag lists its tagged articles, the article header shows its
  tags and no `.bookmark-button`).
- Headless Chromium on the built site: clicking `linux` in the article panel opens
  `/es/search/?tag=linux` with 91 results — the same number the cloud shows for that tag — and the
  message "91 artículos con la etiqueta «linux»"; the Vectorcraft article's header shows
  `vectorcraft (2)`, `diseño gráfico (1)`, `fuentes tipográficas (1)`; clicking the two-word tag opens
  the single tagged article; no Save button in the header.
- `npm run lint`, `typecheck`, `format:check`, `test` (551) and `build` (265 pages) pass.
