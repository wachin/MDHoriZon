# 0030. Cookie consent and the cookie declaration

- **Status:** accepted — implemented after Phase 35; amends [ADR 0029](0029-first-visit-privacy-notice.md)
- **Date:** 2026-12-29
- **Context:** after ADR 0029's informational notice, the author asked whether the site met the
  European Union's cookie requirements. It did not. AdSense was loaded from `index.html` on every
  page and Disqus on every article before the visitor chose anything. A live check on 29 December
  2026 recorded Google requests (`pagead2.googlesyndication.com`, `googleads.g.doubleclick.net`,
  Funding Choices) setting `FCCDCF`, `FCNEC`, `test_cookie`, `IDE` and the `google_ama_config`
  entry; Disqus set `dsq__u`, `dsq__s`, `__jid`, `disqus_unique` and cookies from its advertising
  partners (LiveIntent, Pippio, OpenX, Rezync, Rocket Fuel, `rlcdn.com`, TapAd, Narrative). The
  ePrivacy Directive (art. 5(3), as each country applies it) and the GDPR require prior, informed,
  specific consent before non-essential storage, with refusal as easy as acceptance, granular
  choices, a way to withdraw and a record; an "Entendido" button does none of that.

## Decision

1. **A consent store, not a flag.** `src/core/consent/consent.ts` keeps the choice in
   `mdhorizon:consent` as JSON (`version`, `necessary: true`, `ads`, `comments`, `decidedAt`), read
   through `useSyncExternalStore` with a server snapshot that asks for nothing. It is trusted for six
   months (`CONSENT_MAX_AGE_MS`), a version bump or expiry asks again, and the old
   `mdhorizon:notice-accepted` flag is no longer used (previous visitors are asked once). If storage
   is blocked, the choice still applies to that page view; if the browser has no storage the first
   visit still shows the panel.
2. **The panel is the consent manager.** `PrivacyNotice` keeps ADR 0029's large high-contrast look
   and becomes: on a first visit (or after expiry/version change), the explanation and
   **Accept all** / **Reject all** / **Configure**; in settings, the necessary storage (always on,
   explained), the **Advertising — Google AdSense** and **Comments — Disqus** switches (no box
   pre-ticked on a first visit), **Save preferences**, **Accept all**, **Reject all** and Back/Cancel.
   Refusal is a real same-size button beside acceptance. The story is the one the visitor needs and
   the policy is one click away; **Cookie settings** in the footer reopens the panel in settings on
   every page, including the privacy page, where the panel does not open by itself so the policy can
   be read.
3. **Nothing third-party before consent.** The static AdSense script was removed from `index.html`
   (only the account `meta` stays). An early inline loader in the head appends AdSense only when a
   valid stored choice already allows ads, so on later visits it loads at the top of the page as it
   used to; `AdSenseScript` covers the rest and `AdSlot` renders nothing without ads consent. For
   Disqus, `Comments` loads the embed only when comments are allowed; otherwise the article shows
   why and offers **Load comments** and **Cookie settings**. YouTube was already click-to-play via
   `youtube-nocookie.com` (ADR 0010). Accepting advertising, or withdrawing anything, reloads the
   page (turning ads on triggers the early loader; withdrawing has to unload what was loaded);
   accepting comments only reacts in place. When ads are accepted on the live HTTPS site, Google's
   own Funding Choices consent message can run as before; it is additional to this panel and covers
   Google's ad partners. The site's panel is not a Google-certified CMP, so the AdSense account's
   **Privacy & messaging** settings still have to be verified for EEA/UK personalised ads.
4. **A real declaration.** `src/privacy/privacy.{es,en}.md` now explain the choice, then list: the
   site's own necessary storage (`mdhorizon:theme`, `mdhorizon:reading`, `mdhorizon:consent`, the
   two service-worker caches); the Google cookies observed with ads consent (names, domains,
   purposes and durations); Disqus and the partner cookies observed with comments consent (grouped
   by provider); YouTube on play; GitHub Pages (no cookies, IP logs); what the site does not do;
   legal bases; how to withdraw or delete; and contact. The tables are a snapshot of 29 December
   2026 and say that third parties may set other cookies and change over time. Both languages stay in
   step and the same list is what the footer's "Cookie settings" opens.
5. **Not legal advice, and not everything is ours.** This is the technical implementation of prior
   consent and a declaration; it does not decide Google's or Disqus's own processing or partner
   lists. If a service is added or removed, the panel texts, the cookie tables and the tests must
   change with it. A lawyer should review the result before relying on it for a particular
   jurisdiction.

## Verification

- `src/core/consent/consent.test.ts`: first state, accept/reject/per-service choices, reopening,
  no closing before a choice, six-month expiry, recent choice kept, old version/malformed/future
  dates ignored, non-boolean values treated as refusal, storage blocked, subscribers.
- `src/components/PrivacyNotice.test.tsx`: first-visit prompt, accept all (reloads once because ads
  turn on), reject all (no reload), per-service settings, comments-only (no reload), reopen
  pre-filled and withdraw (reloads), cancel/back, Spanish, privacy page's hidden-by-default panel
  opened from the footer, empty prerender, blocked storage.
- `AdSenseScript.test.tsx` (no static script tag in `index.html`; the early loader checks the key,
  version, ads flag and six-month window; no script before a choice or after rejection; loads once
  with ads consent), `AdSlot` (hidden without ads consent), `Comments` (placeholder without
  consent, enables comments without accepting ads, loads Disqus only with consent), `Footer`
  ("Cookie settings" opens the panel), `App` (prompt, privacy page, rejection remembered) and
  `PrivacyPage` (both languages name the real services and the declaration tables).
- `theme.test.ts` checks the panel text, description, link and button contrast in both schemes, and
  its 3 px black (light) / white (dark) border and title rule.
- Headless Chromium on the built site: first visit and rejected visits request **no** third-party
  host and set no cookie (`__tcfapi` absent, no script tags); accepting advertising reloads and
  loads AdSense (Google hosts only), accepting comments loads Disqus on articles (and its partner
  hosts); withdrawing comments reloads, stops Disqus and shows the placeholder while Google stays;
  the privacy page opens with no panel, contains the tables, and the footer button opens settings;
  English and dark mode; at 390×600 the settings view scrolls inside the panel and its last button
  is reachable; no console errors or warnings.
- `npm run format:check`, `lint`, `typecheck`, `test` (65 files, 602 tests) and `build` (996
  pages) pass.
- Published site (fresh profile at 1360×628, 29 December 2026): the first visit and a rejected visit
  make **no** third-party request and set **no** cookie (`__tcfapi` and `googlefc` are absent and no
  AdSense/Disqus script exists); accepting all reloads the page, loads AdSense and, on the HTTPS
  site, Google's own Funding Choices CMP (`__tcfapi` and `googlefc` present,
  `fundingchoicesmessages.google.com` requested); an article then loads Disqus; withdrawing
  comments reloads, stops Disqus and shows the placeholder while Google stays; the privacy page
  opens with no panel, contains the declaration (own storage, Google, Disqus and its partners), and
  the footer's "Configurar cookies" opens settings; English, dark mode and 390×844 render; no
  console errors or warnings. The policy also names the data controller and the visitor's rights.
