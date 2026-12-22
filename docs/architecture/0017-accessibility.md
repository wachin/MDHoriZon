# 0017. Accessibility, audited

- **Status:** accepted — implemented in Phase 15
- **Date:** 2026-12-22
- **Context:** Phase 15. Accessibility has been part of the renderer since Phase 3; this pass audits it and
  closes the gaps the audit found.

## What was already in place

- **Tables**: `scope="col"` on every header cell (our component, not a schema allowance); a wide table is a
  focusable `role="region"` with a name, so the scroll area is reachable from the keyboard.
- **The copy button**: a real `<button>` with an `aria-label` that changes to "Copied", and feedback in a
  `role="status" aria-live="polite"` region.
- **Diagrams**: the figure is `aria-busy` while loading; the Mermaid source is rendered as a `<pre>` fallback;
  a failure is a `role="status"` message. Mermaid's SVG keeps its `role="graphics-document"` and
  `aria-roledescription` through the sanitizer.
- **Images**: the Markdown `alt` is kept (`ResponsiveImage`); card and cover images are decorative (`alt=""`)
  because the title sits next to them.
- **Contrast**: `src/styles/theme.test.ts` enforces the WCAG AA floor for every pair of colours in both
  schemes, and that no other stylesheet names a colour.
- **Links**: external links open in a new tab with `rel="noopener noreferrer"`; in-page and relative links are
  untouched.

## What this pass added

1. **A skip link** — "Skip to content", off-screen until focused, the first Tab stop. The site header moved
   out of `<main>` into a `banner` landmark, and the content area is `<main id="main-content">`.
2. **A global focus ring fallback** (`:focus-visible` outline in `index.css`) for anything that had no
   component-specific rule.
3. **`prefers-reduced-motion: reduce`** turns off the reading-progress transition, the theme switch and the
   skip-link animation.
4. **A page always has an `h1`.** The article body's own `# ` heading is the page's `h1`; one document in
   the library has none (it starts at `##`), and for that the page renders the article title as its `h1`.
   A `# comment` inside a fenced code block is not mistaken for a heading (`hasLevelOneHeading`).
5. Tests: the skip link and landmark structure (App), the heading detector (`article.test.ts`) and the three
   stylesheet rules (`src/styles/accessibility.test.ts`).

## Measurements and remaining limits

- **134 prerendered pages: 0 without an `h1`.** 59 pages have more than one — the authors write several
  `# ` headings inside a single article; 48 heading-level skips (e.g. `h2` → `h4`) exist in the authored
  content. Neither is changed automatically: rewriting an author's headings would move anchors and the table
  of contents. It is a content-editing matter.
- **Accessibility tree, headless Chromium** on the built site: index 161 interactive nodes, article 40, search
  17 — **none without an accessible name**; one `main` landmark on each.
- **Not done**: a session with a real screen reader (NVDA/JAWS/VoiceOver) by a human. The automated tree is
  what this pass can honestly claim.
