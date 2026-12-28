# 0022. The history of the site under every article

- **Status:** accepted — implemented in Phase 26
- **Date:** 2026-12-27
- **Context:** the author wrote the history of the site (the PFSLE story) and asked for it under every
  article, in Spanish and English, showing the first part with a "Leer más" button that reveals the rest
  in place. Follows [ADR 0020](0020-language-separation.md) and [ADR 0014](0014-static-html-publishing.md).

## Decision

1. **The history is a normal article in both languages** — `ES/Varios/20190801-Historia-de-esta-pagina`
   and `EN/Miscellaneous/20190801-History-of-this-page`, linked by `alternate` — with its images beside
   it. It appears in the index, tags and search like any other entry, and has its own page.
2. **The excerpt is marked in the markdown** by a line `<!-- leer-mas -->`. The code splits the body at
   that line (`splitHistory`), renders the excerpt, and renders the rest only when the reader presses
   the button — in place, with its images. The marker never reaches the DOM (raw HTML is stripped).
   Split at a marker rather than at a heading: the author decides where the preview ends.
3. **The block sits right after the related articles** on every article page, showing the article's
   language's history; on the history's own page the block is not repeated. Its leading `# ` heading is
   demoted to `## ` so the page keeps a single `h1` (ADR 0017).
4. **Images resolve against the history's document URL** (`documentUrlOf(history, base)`), not the
   article's — the images live in the history's folder.
5. **The button is a real `<button>`** with `aria-expanded` and `aria-controls`; its text is the active
   language's (Leer más / Read more, Leer menos / Read less).
6. **Client loading**: the history body is another article's body and only metadata is in the client
   manifest (ADR 0016). On an article page the history's body is loaded before hydration (alongside the
   article's) and by the block on client-side navigation, so the hydrated page keeps the block the
   prerender wrote.

## Verification

- `history.test.ts` (split, no marker, heading demotion), `HistoryBlock.test.tsx` (excerpt, button
  toggles `aria-expanded` and reveals the rest, image resolves against the history's document, Spanish
  button, lazy metadata-only body), `App.language.test.tsx` (block after the related articles in both
  languages, "Leer más"/"Read more" reveals the rest, not on the history's own page).
- Headless Chromium: ES article shows "Historia de esta página" with "Leer más"; after the click the
  rest ("Cuando supe que el Gobierno…") and its images are there; the EN article shows "History of this
  page" / "Read more"; the history page has no block; no runtime errors.
- `npm run lint`, `typecheck`, `format:check`, `test` (543) and `build` (265 pages) pass.

## Update — the button inline after the text

The author asked that the "Leer más" control sit **directly after** the last sentence of the excerpt (not
below it) and be a **rectangular button of its own size**, not a full-width bar.

- `HistoryBlock` appends a placeholder link (`[Leer más…](#historia-leer-mas)`) to the end of the
  excerpt's last paragraph, so it is in the flow of the text; `Link` sees that exact href inside the
  block's context (`HistoryContext`) and renders a real `<button class="history-more">` instead of an
  anchor. It carries `aria-expanded` and `aria-controls`, and it disappears once the rest is shown.
- The label comes from the dictionary (`Leer más…` / `Read more…`), not from the markdown, so the
  history article's own body is untouched.
- CSS: `display: inline-block`, auto width, small padding and a border — measured in the browser at
  1360 px: 111 px wide inside a 736 px paragraph, right after "…fue creciendo con el tiempo.".
- Tests updated: the button is inside `.history-block p`, hides the rest until clicked, disappears after
  the click, keeps the image check; `App.language.test.tsx` uses the names `Leer más` / `Read more`.
