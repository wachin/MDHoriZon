# 0023. Comments with Disqus under the history

- **Status:** accepted — implemented in Phase 27
- **Date:** 2026-12-27
- **Context:** the author asked for Disqus comments below the history of the site.

## Decision

1. `Comments` sits in the article view right under the history block (and is shown on every article,
   both languages). It renders a `#disqus_thread` container and nothing else until the deployment has a
   Disqus **shortname**: `VITE_DISQUS_SHORTNAME`, passed from a repository variable by `deploy-pages.yml`.
   Without it the component returns null — no container, no third-party request (the same pattern as the
   AdSense slot, ADR 0019).
2. The Disqus embed script (`https://<shortname>.disqus.com/embed.js`) is added once, from the client,
   and each thread is identified by the article's **id** and **URL** (and the document title). The
   interface language follows the active language (`language: 'es' | 'en'`).
3. Navigation between articles is client-side; the component re-runs its effect when the article or the
   language changes and calls `window.DISQUS.reset({ reload: true, config })` instead of loading a
   second script.
4. Disqus is third-party code: it sets its own cookies and (in its free plan) may show ads. This is
   recorded here so the trade-off is explicit; the site only contacts Disqus on article pages, and only
   when the shortname is configured.

## Verification

- `Comments.test.tsx`: nothing rendered and no script without the shortname; with the shortname, the
  container, the embed script URL, the per-article configuration (identifier, language) and
  `DISQUS.reset` on navigation.
- The build without the variable has no `disqus_thread` in any page (checked in the prerendered article).
- `npm run lint`, `typecheck`, `format:check`, `test` (546) and `build` (265 pages) pass.
