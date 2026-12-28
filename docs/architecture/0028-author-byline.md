# 0028. The author's byline in every article

- **Status:** accepted — implemented in Phase 32
- **Date:** 2026-12-28
- **Context:** the author asked for his name after the date in the article's meta line, linked to the
  history of the page — the Spanish history on Spanish articles and the English history on English
  ones. Follows [ADR 0022](0022-history-block.md) (the history as an article per language).

## Decision

1. The article's meta line (`.article-meta-line`) reads, in Spanish,
   «<Programa> · <fecha> - Por Washington Indacochea Delgado», and in English
   «<Program> · <date> - By Washington Indacochea Delgado». The `Por` / `By` word comes from the
   dictionary (`byAuthor`); the name itself is a proper noun and is not translated.
2. The name is an `AppLink` to the history of the active language: `historyArticle(articles, language)`
   (the same lookup `HistoryBlock` uses) and `articleHref(routes, history, base)`. Because the view's
   `articles` are already those of the active language, the Spanish article links to the Spanish
   history and the English article to the English one. The date stays localised (`formatDate`).
3. If no history article is found the byline is omitted, leaving the old meta line. On the history's
   own page the byline links to itself (harmless).
4. No new dependency and no CSS change: the link takes the site's normal link styles.

## Verification

- `App.language.test.tsx`: the exact meta text and the link `href` of a Spanish article (to
  `/es/varios/20190801-historia-de-esta-pagina/historia-de-esta-pagina/`) and of an English one (to
  `/en/miscellaneous/20190801-history-of-this-page/history-of-this-page/`).
- Headless Chromium on the built site: the Kwallet article shows «Kwallet · 11 de diciembre de 2026 -
  Por Washington Indacochea Delgado»; clicking the name opens the Spanish history page; the English
  AppImage article shows «… - By Washington Indacochea Delgado» with the English history link.
- `npm run lint`, `typecheck`, `format:check`, `test` (564) and `build` (268 pages) pass.
