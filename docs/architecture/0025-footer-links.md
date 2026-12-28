# 0025. Footer with the author's links

- **Status:** accepted — implemented in Phase 29
- **Date:** 2026-12-28
- **Context:** the author asked for his sites (X, Facebook, Instagram, YouTube, email, GitHub) as icon
  links at the bottom of the site; the last icon is the site itself.

## Decision

1. `Footer` renders in `Shell` after `<main>` on every page, inside `<footer class="site-footer">` with a
   `<nav aria-label>`; it uses the active language's interface words.
2. Seven links, each an icon: X, Facebook, Instagram, YouTube and GitHub as plain external `<a>` with
   `target="_blank" rel="noopener noreferrer"` (the browser handles them, not the SPA router); the email
   as `mailto:linuxfrontier@proton.me`; the site's home as an `AppLink` to `languageHomePath` (so it
   follows the active language).
3. Hovering shows the name through `title`; the same text is the `aria-label` (email: "Correo
   electrónico: …" / "Email: …"). Icons are inline SVG with `aria-hidden="true"`, our own markup — no
   icon dependency, no font — and take `currentColor` from the theme (ADR 0007), with the accent colour
   and surface on hover/focus.
4. The email address is not displayed as text; it is in the link's name/href. (If the author prefers the
   address visible, that is a one-line change.)
5. No new dependencies; no change to content.

## Verification

- `Footer.test.tsx`: the five social links (href, target, rel, title, hidden SVG), the email (`mailto:`),
  the website (active-language home), Spanish/English labels and aria-label of the nav; the App test
  finds the footer on an article page.
- Headless Chromium on the built site: seven `.footer-link` icons on /es/ and a search page, expected
  titles and hrefs, `target=_blank` on the social ones, `/es/` and `/en/` for the website.
- `npm run lint`, `typecheck`, `format:check`, `test` (555) and `build` (265 pages) pass.
