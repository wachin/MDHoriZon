# 0013. The Progressive Web App: cached shell, versioned caches, honest limits

- **Status:** accepted — implemented in Phase 11
- **Date:** 2026-12-21
- **Context:** Phase 11; follows [ADR 0012](0012-content-loading.md) (content loading); its content-download half
  waits on Phase 17

## Context

Phase 11 asks whether the web version can read offline. The requirements were evaluated first:

| PWA requirement  | Where it stands                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------- |
| HTTPS            | GitHub Pages serves HTTPS; `localhost` is a secure context in dev                         |
| Web app manifest | none existed; needed name, start URL, scope, icons, colours                               |
| Icons            | only an SVG favicon; needed 192 and 512 px PNGs and a maskable one                        |
| Service worker   | none; it has to cache the shell and survive a deploy                                      |
| Routing          | real article paths, served by a `404.html` fallback ([ADR 0012](0012-content-loading.md)) |

The library is already **bundled into the entry script** (Phase 10), so caching that one script makes every
article's text readable offline with no extra download. What is _not_ in the script is the content images,
which are separate files the browser fetches lazily.

## Decision

1. **A hand-written service worker, generated at build time** (`pwaPlugin` in `vite.config.ts` writes `sw.js`
   from `src/pwa/service-worker-source.ts`). No `vite-plugin-pwa`, no Workbox: the worker is about a hundred
   lines, the project's rule is not to add a dependency without a reason, and a generated-by-library worker is
   harder to reason about than one that can be read.
2. **The manifest is generated too** (`src/pwa/manifest.ts`), because it carries the deployment's base path —
   a manifest written for `/` would launch at the wrong address on GitHub Pages — and two `theme-color` metas
   cover the light and dark backgrounds, since a manifest cannot read CSS variables.
3. **What is precached at install is the shell**: `index.html`, `404.html`, the entry script and stylesheet,
   the icons, `favicon.svg`, `icons.svg`, the fallback cover and the manifest. The KaTeX and Mermaid chunks are
   cached at runtime the first time a page needs them, and content images the first time they are seen.
4. **Navigations are network-first, with the cached shell as the offline fallback.** The first version was
   cache-first, which meant an open tab kept serving the previous deploy's CSS and scripts until the worker
   updated — a panel fix looked like it had not shipped. Online, a navigation now gets the fresh page (the
   prerendered HTML, Phase 12); offline, it gets the cached shell and the application routes itself. That
   keeps an article reachable offline. **Except a navigation that names a file**: a last segment with an extension (`sitemap.xml`,
   `robots.txt`, the verification file) goes to the network. The first version answered those with the shell
   too, so opening the sitemap in a browser that had loaded the site showed "Page not found" instead of the
   XML — Googlebot never runs the worker, which is why the live test passed while a reader's browser did not.
5. **Cache versioning is the build's fingerprint**: the version is an FNV-1a hash of the precache list, which
   contains the hashed asset names, so any change to the shell changes it. Caches are named
   `mdhorizon-shell-<version>` and `mdhorizon-runtime-<version>`.
6. **Invalidation on activate**: every cache with our prefix that is not the current version is deleted.
7. **Nothing stale becomes silently permanent**: the worker calls `skipWaiting()` and `clients.claim()`, so a
   new build takes over at once; the page reloads once when a _new_ worker takes control (guarded so the
   first install does not reload every first visit); and `register()` uses `updateViaCache: 'none'`, so the
   worker script itself is always revalidated.
8. **Offline status** is a small `role="status"` pill in the header, shown from the `offline`/`online` events.
   The browser knows its connection state; polling would be worse.
9. **Registration is production-only and guarded**: no worker in dev (the assets are not hashed there), and a
   browser without `navigator.serviceWorker` is a working online site.

## What this deliberately does not do

- **It does not download the library ahead of time.** "Cache downloaded content" is a Phase 11 task that
  depends on a download the offline content library (Phase 17) provides — this phase caches the shell and
  defines the cache lifecycle. A reader gets offline every article's _text_ (it is in the bundled script)
  and the images they have already seen.
- **It does not make the articles discoverable by search engines.** That is Phase 12's static HTML; a cached
  client-rendered page is still a client-rendered page to a crawler.

## Consequences

- An installed or visited site reads offline: verified in headless Chromium over CDP — the worker reaches
  `activated|controlled`, the shell cache exists, a reload with the network emulated offline renders the
  index, and navigating to an article path offline renders the article, with the offline badge shown.
- `public/icons/` gains four PNGs generated from `favicon.svg`.
- `npm run build` now emits `manifest.webmanifest` and `sw.js`; the `404.html` fallback and the manifest are
  linked from the built `index.html`.
- Phase 14's bundle split (a generated manifest plus one chunk per article) will change what the shell
  precaches: the worker's precache list is computed from the built filenames, so it will follow without edits.
