# 0029. The first-visit privacy notice

- **Status:** accepted — implemented after Phase 35
- **Date:** 2026-12-29
- **Context:** the author asked for the first-visit notice of strings-of-heaven to appear on
  MDHoriZon too. That site's `PrivacyNotice` shows a fixed card at the bottom on a first visit and
  keeps the dismissal in `localStorage`; the author wants the same system here. Follows
  [ADR 0026](0026-privacy-page.md) (the privacy page and its real third-party facts).

## Decision

1. **An informational card, not a consent dialog.** `PrivacyNotice` (`src/components/PrivacyNotice.tsx`)
   is a small card fixed at the bottom of the page: the explanation, a `Más información` /
   `More information` link to the active language's privacy page, and an `Entendido` / `Got it`
   button. The site sets no cookies of its own and the notice asks for no consent, so there is no
   “reject” option to offer; it informs and can be dismissed. It is a `role="region"` with an
   `aria-label` so assistive technology can find it, and it has no focus trap and blocks nothing.
2. **Dismissal is remembered per browser.** Pressing the button stores `'1'` under
   `mdhorizon:notice-accepted`, following the existing `mdhorizon:` keys (`theme`, `reading`). The
   flag is read through `useSyncExternalStore` with a server snapshot that hides the notice, so the
   prerendered HTML carries no notice and cannot flash for a returning visitor; a first visit shows
   it when the page hydrates. If storage is blocked the notice still shows and the button closes it
   for that visit, as a notice that could not be remembered would.
3. **It never covers the privacy page.** `App.tsx` renders it only when `route.kind !== 'privacy'`.
   The notice does not mark itself accepted when the link is followed: reading the policy is
   available, and the card stays until the visitor presses the button (the strings-of-heaven
   behaviour).
4. **The text is MDHoriZon's own, in both languages.** It says the site uses no tracking or
   analytics cookies _of its own_ (third parties — Disqus, Google AdSense, GitHub Pages, YouTube —
   are the ones the privacy page names), and lists what is really kept: preferences (the theme),
   reading progress (recent, position, bookmarks) and the offline content. `noticeLabel`,
   `noticeText`, `noticeMore` and `noticeOk` live in `src/i18n/texts.ts`. The privacy page lists the
   new `mdhorizon:notice-accepted` flag and its date was updated.
5. **Styling** is in `src/index.css` with the theme variables and one new token, `--shadow-color`,
   defined for light and dark in `src/styles/theme.css` (the only file allowed to name a colour). The
   card is up to 50 rem wide, centred, with the text and link on the left and the button on the
   right from 40 rem; on phones it stacks with the button at the end. `Más información` /
   `More information` never wraps across lines.

## Verification

- `PrivacyNotice.test.tsx`: first visit (text, link, button), dismissal stored and not shown again,
  hidden when the flag exists, Spanish labels and link, empty prerender (`renderToString`), storage
  blocked still shows.
- `App.test.tsx`: shown on the home page (Spanish), hidden on `/es/privacy/`, shown in English on
  `/en/` with `/en/privacy/`, and dismissed for a later render.
- `PrivacyPage.test.tsx` includes `mdhorizon:notice-accepted` among the stored keys the policy names.
- Headless Chromium on the built site: first visit at 1360×628 shows the card at the bottom centre
  (50 rem wide, 76 px tall, two lines), `Más información` opens `/es/privacy/` with no card over it,
  returning shows it again, `Entendido` stores the flag and a reload hides it; English shows
  «Search on PFSLE…» plus the English notice and link; an article shows it; dark theme uses the dark
  card; 390×844 stacks text and button without overflow; no console errors.
- `npm run format:check`, `lint`, `typecheck`, `test` (574) and `build` (996 pages) pass.
