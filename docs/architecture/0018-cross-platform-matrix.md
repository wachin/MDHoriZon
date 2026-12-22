# 0018. Cross-platform validation, the columns this machine can check

- **Status:** accepted — Phase 16, Desktop Web / Mobile Web / Offline
- **Date:** 2026-12-22
- **Context:** Phase 16. Android and iOS do not exist yet (Phases 18–20); "Download all" is Phase 17.

`scripts/validate-matrix.mjs` runs the built site in headless Chromium (desktop 1280 px, mobile 390 px,
and offline after the service worker has cached the page) and prints one JSON line per column. Run
instructions are in its header. Results on 22 December 2026:

| Check                                                                          | Desktop Web                                                                                                                                                     | Mobile Web | Offline                                        |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------- |
| Basic Markdown                                                                 | ✅                                                                                                                                                              | ✅         | ✅ (article body off the service-worker cache) |
| GFM (autolink literals)                                                        | ✅                                                                                                                                                              | ✅         | —                                              |
| Tables (`th[scope=col]`)                                                       | ✅                                                                                                                                                              | ✅         | —                                              |
| Wide tables (focusable `role=region`, overflow)                                | ✅                                                                                                                                                              | ✅         | —                                              |
| Code blocks                                                                    | ✅                                                                                                                                                              | ✅         | —                                              |
| Copy button                                                                    | ✅ (button + live region; clipboard needs a user gesture, so headless sees the designed "unavailable" fallback — the copy itself is under test)                 | ✅         | —                                              |
| Images / relative assets                                                       | ✅ (1 of 1 loaded)                                                                                                                                              | ✅         | —                                              |
| Themes (toggle changes `data-theme` and `--background`)                        | ✅                                                                                                                                                              | ✅         | —                                              |
| Navigation and back button                                                     | ✅                                                                                                                                                              | ✅         | ✅ (index off the cache)                       |
| Security (no `javascript:` links, no `<script>` in the body, `rel="noopener"`) | ✅                                                                                                                                                              | ✅         | —                                              |
| No horizontal overflow                                                         | ✅                                                                                                                                                              | ✅         | —                                              |
| KaTeX / Mermaid                                                                | not ticked: no article in the library has a live formula or diagram (the samples are syntax inside code blocks); both stay covered by the golden-document suite |            |                                                |
| Android / iOS WebView, Download all                                            | need Phases 17–20                                                                                                                                               |            |                                                |

So the matrix is ticked for the web columns that can be checked here, and the Android/iOS columns are
left for when those apps exist — not marked on faith.
