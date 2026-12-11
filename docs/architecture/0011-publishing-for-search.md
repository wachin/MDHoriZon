# 0011. Publishing for search engines: one HTML file per article

- **Status:** proposed — the tasks are Phase 13's; nothing here is implemented yet
- **Date:** 2026-12-11
- **Context:** Phase 13 (web publishing); depends on [ADR 0009](0009-content-model.md) for identity and on
  [ADR 0010](0010-media-and-embeds.md) for media

## Context

The author wants the tutorials to be found through Google. Measured on the deployed site on 2026-12-11, what a
crawler receives is this and nothing else:

```html
<html lang="en">
  <head>
    <title>MDHoriZon</title>
  </head>
  <body>
    <div id="root"></div>
    <script src="/MDHoriZon/assets/index-….js"></script>
  </body>
</html>
```

One URL. No text. No `meta name="description"`, no canonical link, no Open Graph, `lang="en"` over Spanish content,
and no `robots.txt` or sitemap. The reading experience is complete and the _publishing_ side is not, which is why
the roadmap's Phase 13 exists.

Two facts constrain the answer:

1. **GitHub Pages serves static files.** There is no server, so no server-side rendering and — this matters more
   than it looks — **no server-side redirects**. A URL that is published and later changes cannot be 301-ed.
2. **Google renders JavaScript, but as a second, deferred pass.** It is neither immediate nor guaranteed, and it
   does not change that a client-side route without a real path is not a separate page.

## Decision

1. **The build emits one HTML file per article**, with the article's text in the HTML, its own `<title>`, a
   `<meta name="description">`, a canonical link, and Open Graph tags. That is the phase's added task list, and it
   is the whole point: an article that exists only after a script runs is not a page.
2. **URLs are real paths, never fragments.** `/es/android-studio/2026-04-14/…` is a page; `#/articulo` is not.
   This is a constraint on the loader in Phase 10, recorded here because it is cheap now and expensive later.
3. **Frontmatter is the input, not the output.** `description` becomes the meta description and the Open Graph
   description; `tags` feed navigation and the site's own search. Tags are **not** keywords for Google, whose
   `<meta name="keywords">` support ended years ago, so no tag pages are created _for ranking_ — only if readers
   use them.
4. **`sitemap.xml` and `robots.txt` are generated from the same article list**, so they cannot disagree with what
   was built. The sitemap is submitted in Search Console; it is a hint, not a submission.
5. **Each page declares its own language**, and the ES/EN pair declares `hreflang` with a self-referencing
   canonical per language. The shell's `lang="en"` over Spanish content is wrong today and is fixed by this task.
6. **Mermaid stays client-side.** The text is what a search engine needs; a diagram that appears after a script is
   a rendering consequence, not an indexing defect. Diagrams are not a reason to block the phase.
7. **The published output is deterministic** from `content/`, so two builds of the same commit are identical —
   the same property the rest of the project is built around, and the reason no timestamps or random ids enter the
   HTML.

## Alternatives considered

- **Rely on Google's JavaScript rendering.** Rejected: deferred, not guaranteed, and it does not create the URLs.
  It would also leave the site's own preview screen — not the library — as the only thing that could be indexed.
- **Keep the SPA and add a prerender service.** Rejected: a third party in the publishing path, and a dependency
  that must keep working for the article pages to exist at all.
- **Run a server (SSR) instead of GitHub Pages.** Rejected: the project's deployment is static by design, and a
  server is a cost and an attack surface the roadmap does not ask for.
- **Hash routing.** Rejected: fragments are not separate pages; all 133 entries would be one page.
- **`<meta name="keywords">` from the tags.** Rejected: ignored by search engines for over a decade. The tags are
  for readers and for the site's own search.

## Consequences

- **The article URLs must be decided before indexing, not after.** Because GitHub Pages cannot redirect, a later
  move to a custom domain would lose the ranking the old URLs earned. The author should decide whether
  `wachin.github.io/MDHoriZon/…` is the permanent home, or buy a domain first; a custom domain also removes the
  repository name from every URL and makes the base path `/`.
- Build time grows with the library: 133 articles today, each rendered once. KaTeX runs at build time; Mermaid and
  the copy button stay in the browser.
- Phase 10 must hand the publisher a URL per article — an identity (`id`) is not a URL, and the mapping belongs to
  the publishing layer, not to the content model
  ([ADR 0009](0009-content-model.md) point 1 deliberately left it out).
- `docs/content-metadata.md` (the drafted descriptions and tags) is the raw material for the `description` field;
  until an author accepts a draft, the description is derived from the entry's first paragraph.
- Two languages with 2 English entries today: the `hreflang` task is small now and will matter if the English
  library grows, so it is specified up front rather than retrofitted.
