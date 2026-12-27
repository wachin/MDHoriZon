# 0020. Separate the site by language

- **Status:** accepted — implemented in Phase 24
- **Date:** 2026-12-27
- **Context:** the author asked for `/es/` and `/en/` sites; follows [ADR 0014](0014-static-html-publishing.md)
  (prerendering) and [ADR 0009](0009-content-model.md) (the language comes from the folder tree).

## Decision

1. **The URL decides the language**, never the browser and never a stored value: `/es/…` is Spanish,
   `/en/…` is English, and `/` (and any path that does not name a language) is Spanish. One helper
   (`languageOfPath`) reads the first segment; every view then receives only that language's articles
   (`articlesInLanguage`), so home, counter, tags, pagination, related, previous/next, recently read,
   bookmarks, search and tag results cannot mix languages — the filtering happens once, at the shell.
2. **`<html lang>`, the interface and the dates follow the language.** The texts live in one dictionary
   (`src/i18n/texts.ts`) with English and Spanish keys side by side, read through a context
   (`LanguageProvider`, `useLanguage`, `useText`) — no dependency. Dates are written the way each
   language writes them (`16 de septiembre de 2026` / `September 16, 2026`) from the stored `YYYY-MM-DD`
   read as UTC midnight.
3. **Homes `/es/` and `/en/`**, prerendered, with their own title, description, canonical and the
   `hreflang` set (both homes, `x-default` → `/es/`), both in `sitemap.xml`. `/` renders the Spanish home,
   canonical to `/es/`, is **not** in the sitemap, and is not redirected (GitHub Pages cannot 301).
4. **Published article URLs do not change**: articles keep `/<lang>/<program>/<date>/<slug>/`.
5. **The selector `ES | EN`** in the header is two real links: the other language goes to the article's
   translation when its `alternate` field names one, and to the other language's home otherwise (every
   published article has one today; the path is exercised by a unit test of `languageSwitchHref`); the
   active language links to its home. The site name links to the active language's home. The header
   search remounts on a language change, so the query and its results are empty.
6. **The search** (`/es/search/`, `/en/search/`) searches only the active language's articles; its
   placeholder, messages and result count are in that language. Case and accents are ignored as before.
   The old `/search/` still resolves, as Spanish.

## Verification

- New tests: `src/i18n/language.test.ts` (language from URL, per-language paths, filtering by language,
  date format, dictionary key parity), `src/i18n/selector.test.ts` (selector target: translation or other
  home), `src/App.language.test.tsx` (a search in `/en/` returns only `/en/` entries and vice versa; the
  homes do not mix languages; `/` is Spanish and canonical to `/es/`; the selector goes to the right
  page).
- Build: **263 prerendered pages** (root + both homes + the articles of both languages); the root
  carries `lang="es"`, canonical `…/es/` and the three `hreflang` links; the sitemap has 262 URLs (two
  homes, the articles) and no root.
- Headless Chromium: `/en/` shows only English cards, the selector goes to `/es/`, the search box is
  empty after switching, an English search lists only `/en/` results; zero runtime errors.
- `npm run lint`, `typecheck`, `format:check`, `test` (528) and `build` pass.
