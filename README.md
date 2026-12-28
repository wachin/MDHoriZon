# MDHoriZon

> **A Markdown reading and publishing engine that renders consistently on the web, inside Android WebViews and
> inside iOS WebViews — with an optional, user-controlled offline content library.**

[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
[![Status: Phase 0 · foundation](https://img.shields.io/badge/status-phase%200%20%C2%B7%20foundation-blue)](#project-status)
[![PRs: welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)
[![Deploy to GitHub Pages](https://github.com/wachin/MDHoriZon/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/wachin/MDHoriZon/actions/workflows/deploy-pages.yml)

**Live (starter screen only):** <https://wachin.github.io/MDHoriZon/> — the repository is published, but the reader
itself does not exist yet. See [Project status](#project-status).

MDHoriZon is **not** a blog CMS and **not** yet another Markdown editor. It begins as a Markdown **reader**:
one rendering core, reused unchanged across the desktop browser, the mobile browser, an Android application and an
iOS application, with offline reading available when the user explicitly asks for it.

The full design document lives in [`ROADMAP.md`](ROADMAP.md). This README is the practical entry point: what the
project is, how to run it, how to contribute, and how to avoid destroying the repository.

---

## Table of contents

- [What is MDHoriZon?](#what-is-mdhorizon)
- [Quick start](#quick-start)
- [Available npm scripts](#available-npm-scripts)
- [Where to edit the site's own text and links](#where-to-edit-the-sites-own-text-and-links)
- [What MDHoriZon is and is not](#what-mdhorizon-is-and-is-not)
- [Features](#features)
- [Architecture: one core, many targets](#architecture-one-core-many-targets)
- [The golden rule](#the-golden-rule)
- [Technology stack](#technology-stack)
- [Project status](#project-status)
- [Out of scope: the Markdown editor](#out-of-scope-the-markdown-editor)
- [Repository structure](#repository-structure)
- [The Golden Test Document and fixtures](#the-golden-test-document-and-fixtures)
- [Bootstrap notes: how this repository was initialized](#bootstrap-notes-how-this-repository-was-initialized)
- [Contributing](#contributing)
- [Documentation map](#documentation-map)
- [Security](#security)
- [License](#license)

---

## What is MDHoriZon?

MDHoriZon is a **Markdown engine plus a reading application**.

It takes Markdown — plain files, with frontmatter, images and relative links — and turns it into a document that is
readable, predictable, secure and responsive on every target the project supports. The same content pipeline feeds
the website deployed to GitHub Pages, the Android app, the iOS app, and the optional offline library, so a document
never renders differently depending on where it is opened.

Concretely, MDHoriZon aims to be:

- a **rendering engine** (unified / remark / rehype based) that is testable in isolation, without React page code;
- a **reading application** with responsive typography, themes, navigation and accessibility;
- a **publishing frontend** for Markdown content, deployable as a static site to GitHub Pages;
- a **Capacitor application** for Android and iOS;
- an **optional offline reader**, where the user chooses what to download and keeps it available without network.

### Who it is for

- People who write in Markdown and want to _publish_ it without adopting a CMS.
- People who want the same article to be readable on a phone, in an app, and offline.
- Developers who need a reusable, sanitized, well-tested Markdown renderer they can embed in their own product.

### Documentation language

All project documentation is written in **English** on purpose: it is the language that lets international
contributors review and continue the work. Translations (`README.es.md`, and so on) are welcome as additional
files — never as replacements.

---

## Quick start

Requirements:

- **Node.js `^20.19.0 || ^22.13.0 || >=24`** (ESLint 10 sets the strictest floor; Node 22 LTS is recommended).
- **npm 10+** (the committed `package-lock.json` is the source of truth for versions).
- Git.

```bash
# 1. Fork on GitHub, then clone YOUR fork
git clone https://github.com/<your-user>/MDHoriZon.git
cd MDHoriZon

# 2. Keep the original repository as a remote so you can sync
git remote add upstream https://github.com/wachin/MDHoriZon.git

# 3. Use the documented Node version, then install exactly what the lockfile pins
nvm use   # reads .nvmrc; the required range is in package.json "engines"
npm ci

# 4. Start the development server (prints a local URL, usually http://localhost:5173/)
npm run dev
```

To work on a feature:

```bash
git switch -c feat/short-description
# ... edit ...
npm run lint && npm run build
git commit -m "feat: short description"
git push -u origin feat/short-description
# then open a Pull Request against wachin/MDHoriZon
```

> If you are inside a locked-down or sandboxed environment where `npm` fails with `EROFS` while writing to
> `~/.npm/_cacache`, redirect the cache into the project (already gitignored):
>
> ```bash
> npm_config_cache="$PWD/.cache/npm" npm ci
> ```

---

## Available npm scripts

| Command                | What it does                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------- |
| `npm run dev`          | Starts the Vite dev server with HMR.                                                   |
| `npm run build`        | Type-checks the whole project (`tsc -b`) and produces the production build in `dist/`. |
| `npm run preview`      | Serves the built `dist/` locally, to verify the production output.                     |
| `npm run lint`         | Runs ESLint over the repository.                                                       |
| `npm run typecheck`    | Runs `tsc -b` only, without emitting a build.                                          |
| `npm test`             | Runs the test suite once (Vitest).                                                     |
| `npm run test:watch`   | Runs the test suite in watch mode.                                                     |
| `npm run format`       | Formats the repository with Prettier.                                                  |
| `npm run format:check` | Verifies formatting without writing (used in review).                                  |

**Before opening a pull request, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` and
`npm run build` must all pass.** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs exactly that on every
pull request, so a broken change is caught before review.

Tests are split by purpose: unit and component tests live next to the code they cover (`src/**/*.test.ts(x)`) and
cross-cutting or fixture checks live in `tests/**/*.test.ts`. The reasoning is recorded in
[`docs/architecture/0001-test-runner-and-test-layout.md`](docs/architecture/0001-test-runner-and-test-layout.md).

Prettier deliberately **ignores `ROADMAP.md` and `tests/fixtures/`** (see [`.prettierignore`](.prettierignore)):
the specification and the golden fixture are hand-maintained, byte-stable documents, and reformatting them would
produce large unrelated diffs that obscure real changes.

---

## Where to edit the site's own text and links

Some parts of the site are not articles under `content/`: the privacy page, the footer's social links and the
footer's copyright line. This is where each one lives, for editing by hand:

| What                                                  | Where                                                                                                                                                              | Notes                                                                                                                                                          |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| History of the page (Spanish)                         | [`content/ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina.md`](content/ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina.md)   | Markdown; its images are in `images/` beside it. Also an article at `/es/varios/20190801-historia-de-esta-pagina/historia-de-esta-pagina/`.                    |
| History of the page (English)                         | [`content/EN/Miscellaneous/20190801-History-of-this-page/History-of-this-page.md`](content/EN/Miscellaneous/20190801-History-of-this-page/History-of-this-page.md) | Markdown; its images are in `images/` beside it. Keep both languages in step; `alternate` links them.                                                          |
| Privacy and cookies page (Spanish)                    | [`src/privacy/privacy.es.md`](src/privacy/privacy.es.md)                                                                                                           | Markdown; published at `/es/privacy/`.                                                                                                                         |
| Privacy and cookies page (English)                    | [`src/privacy/privacy.en.md`](src/privacy/privacy.en.md)                                                                                                           | Markdown; published at `/en/privacy/`.                                                                                                                         |
| The page that renders them                            | [`src/components/PrivacyPage.tsx`](src/components/PrivacyPage.tsx)                                                                                                 | A fixed page, not an article: no comments, no history block, not in the index, tags or search. `/privacy/` is the Spanish alias (canonical to `/es/privacy/`). |
| Footer links: X, Facebook, Instagram, YouTube, GitHub | [`src/components/Footer.tsx`](src/components/Footer.tsx), the `OUTSIDE` list                                                                                       | Each entry has a `label` (the name shown on hover and read by screen readers) and an `href` (the address).                                                     |
| Contact email                                         | [`src/components/Footer.tsx`](src/components/Footer.tsx), the `EMAIL` constant                                                                                     | It feeds the footer's `mailto:` link and its label. The privacy page also names the address in its own Markdown.                                               |
| The "site" icon (globe)                               | [`src/components/Footer.tsx`](src/components/Footer.tsx)                                                                                                           | It always links to the active language's home (`/es/` or `/en/`); there is no address to edit.                                                                 |
| Footer copyright line                                 | [`src/i18n/texts.ts`](src/i18n/texts.ts), key `footerCopyright`                                                                                                    | There is an English entry and a Spanish entry; change both.                                                                                                    |
| "Privacy and cookies" link text                       | [`src/i18n/texts.ts`](src/i18n/texts.ts), key `privacyLink`                                                                                                        | Also in both dictionaries.                                                                                                                                     |

The **history of the page** that appears under every article is those two Markdown files (Spanish and
English): the excerpt shown by default goes from the top down to the line `<!-- leer-mas -->`; everything below
that line is what the "Leer más…" / "Read more…" button reveals. The code that finds the two files is
[`src/core/content/history.ts`](src/core/content/history.ts) (the ids of the two articles) and the block that
renders them is [`src/components/HistoryBlock.tsx`](src/components/HistoryBlock.tsx). The history is not repeated
on its own page.

After changing any of these, run `npm run build` (or `npm run dev` / `npm run preview`) to see the result, and
`npm test` — the privacy page, the history block and the footer are covered by tests.

---

## What MDHoriZon is and is not

### In scope, initially

Markdown rendering, a responsive reading experience, Markdown-based publishing, static deployment, a Capacitor
application for Android/iOS, and an optional offline content reader.

### Explicitly deferred

These must **not** distract the first implementation: user accounts, authentication, comments, social features,
payments, a full CMS, a cloud database, server-side rendering, a complex authoring interface, and a complete
Markdown editor.

The last point matters, and it is stronger than "deferred": the editor is **out of scope** — see
[Out of scope: the Markdown editor](#out-of-scope-the-markdown-editor).

---

## Features

### Working today (Phase 0 — foundation)

- Vite 8 + React 19 + TypeScript 6 project, building and type-checking.
- **TypeScript strict mode** across application and tooling configs, with project references.
- ESLint 10 (flat config) with `typescript-eslint`, React Hooks and React Fast Refresh rules.
- **Prettier** configured, with the specification documents excluded so they stay byte-stable.
- **Vitest** test suite with jsdom and Testing Library, including guards for the fixture invariants and for the
  GitHub Pages base path.
- **CI on every pull request**: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs formatting, lint,
  types, tests and the production build.
- **Grouped Dependabot updates** for npm and GitHub Actions, with major upgrades left for deliberate review.
- **GitHub Pages base path** (`/MDHoriZon/` in production, `VITE_BASE`-overridable) and `public/.nojekyll`.
- **Automated Pages deployment**: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) builds
  and publishes `dist/` on every push to `main`, passing the base path reported by GitHub Pages through `VITE_BASE`
  so forks deploy correctly without editing the config.
- HMR development server and a verified production build.
- Lockfile generated (`package-lock.json`, verified with `npm ci`); dependency and secrets hygiene in `.gitignore`.
- [`AGENTS.md`](AGENTS.md): the rules human and AI contributors must follow.
- The [Golden Test Document](tests/fixtures/Golden-Test-Document.md) fixture and its assets.

### Planned for the reader (Phases 1–20)

The reading experience must support, at minimum:

- Standard Markdown and **GitHub Flavored Markdown** (tables, task lists, strikethrough, autolinks).
- Headings with deterministic, linkable anchors.
- Ordered, unordered and nested lists; task lists; blockquotes; horizontal rules.
- Links, including **relative links** resolved against the source document.
- Images, including **relative images**, lazy loading and graceful failure.
- Inline code and fenced code blocks with **syntax highlighting** and **copy-to-clipboard**.
- Tables that **scroll horizontally** on narrow screens without breaking the viewport.
- **Mathematical notation with KaTeX** (`$inline$` and `$$display$$`).
- **Mermaid diagrams**, lazy-loaded, whose failures never break the article.
- Responsive typography, light and dark themes.
- A **security boundary** that sanitizes embedded HTML, `javascript:` URLs, event handlers and dangerous SVG.
- A **content model** with frontmatter and a content-loading architecture.
- An **offline content library**: explicit download, integrity, update and delete.
- A PWA/web-offline layer, GitHub Pages publishing, and Capacitor packaging for Android and iOS.
- Search, navigation, accessibility hardening and performance budgets.

None of these is implemented yet. The roadmap is the authoritative, itemized list — this section is only a summary.

---

## Architecture: one core, many targets

The project's central constraint is that **the rendering core is independent from the application UI**, and that
there is exactly one Markdown implementation for every target.

```text
                         Markdown source
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Content / Frontmatter│
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Markdown Core       │
                    │ unified / remark /  │
                    │ rehype              │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
          GFM / links       KaTeX           Mermaid
          tables/lists      mathematics      diagrams
              │                │                │
              └────────────────┼────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │ Security / Sanitizer│
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Render Components   │
                    │ CodeBlock           │
                    │ TableWrapper        │
                    │ Images              │
                    │ MermaidDiagram      │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
          Web browser      Capacitor        Offline layer
                              │                │
                         Android/iOS      local content
```

Practical rules that follow from this diagram:

1. The Markdown core must be usable and testable **without React page components**.
2. There must be **no separate renderer for web and mobile**.
3. The sanitizer is a **mandatory stage**, never an optional plugin.
4. Plugins are configured in **one centralized place**, not scattered across components.

### The golden rule

> **No Markdown feature is considered complete until it works in the desktop browser, mobile browser, Android
> WebView, and has a reproducible automated or fixture-based test.**

This is the project's definition of done. A feature that renders on your laptop is not finished.

---

## Technology stack

Exact versions are declared in [`package.json`](package.json) and pinned by `package-lock.json`; the roadmap
deliberately does not hard-code them.

| Layer          | Technology                                           | Notes                                                                                     |
| -------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| UI             | React + TypeScript (strict)                          | Current stable.                                                                           |
| Build          | Vite                                                 | Fast dev server, static output for GitHub Pages.                                          |
| Linting        | ESLint (flat config)                                 | `typescript-eslint`, React Hooks, React Refresh.                                          |
| Formatting     | Prettier                                             | No semicolons, single quotes. `ROADMAP.md` and `tests/fixtures/` are excluded on purpose. |
| Markdown       | `react-markdown`                                     | Primary React renderer.                                                                   |
| GFM            | `remark-gfm`                                         | Tables, task lists, strikethrough, autolinks.                                             |
| Math           | `remark-math` + `rehype-katex` + `katex`             | Local rendering, no external service.                                                     |
| Highlighting   | `rehype-highlight` + `highlight.js`                  | Fenced code blocks.                                                                       |
| Diagrams       | Mermaid                                              | Lazy-loaded on demand.                                                                    |
| Sanitization   | `rehype-sanitize` or an equivalent controlled policy | Security boundary; compatibility verified before adoption.                                |
| Mobile         | Capacitor                                            | Shared web app packaged for Android/iOS.                                                  |
| Web publishing | GitHub Pages                                         | Static deployment.                                                                        |
| CI/CD          | GitHub Actions                                       | Lint, test and build.                                                                     |
| Offline        | Service Worker + Cache Storage / IndexedDB           | Web PWA, plus native storage for the mobile library.                                      |

### Dependency policy

- Do not upgrade dependencies blindly; review breaking changes first.
- Keep `package-lock.json` committed.
- Prefer well-maintained, focused dependencies.
- Do not add a dependency when the platform or the existing stack already solves the problem.
- **Every significant dependency must have a clear reason to exist** and its bundle impact evaluated.

---

## Project status

**Current phase: Phase 0 — Repository Foundation.** The application renders the starter screen only; no Markdown
pipeline exists yet. The foundation itself is complete and committed.

Phase 0 checklist:

| Task                                                | Status                                                 |
| --------------------------------------------------- | ------------------------------------------------------ |
| Confirm the GitHub repository is `wachin/MDHoriZon` | ✅                                                     |
| Initialize Vite + React + TypeScript                | ✅                                                     |
| Configure ESLint                                    | ✅                                                     |
| Configure Prettier                                  | ✅                                                     |
| Configure TypeScript strict checking                | ✅                                                     |
| Configure `vite.config.ts` for GitHub Pages         | ✅                                                     |
| Determine/configure the repository base path        | ✅ `base: '/MDHoriZon/'`, overridable with `VITE_BASE` |
| Add `public/.nojekyll`                              | ✅                                                     |
| Add `AGENTS.md`                                     | ✅                                                     |
| Add the project `.gitignore`                        | ✅                                                     |
| Add the Golden Test Document                        | ✅                                                     |
| Commit the initial foundation                       | ✅                                                     |

Milestones (see [`ROADMAP.md`](ROADMAP.md) for the full breakdown):

| Milestone | Scope                                                   |
| --------- | ------------------------------------------------------- |
| **M0**    | Repository foundation, linting, formatting, agent rules |
| **M1**    | Core Markdown/GFM renderer                              |
| **M2**    | Security boundary and sanitization                      |
| **M3**    | Golden test suite                                       |
| **M4**    | Code blocks, tables, math, Mermaid                      |
| **M5**    | Reading experience and themes                           |
| **M6**    | Content model and article navigation                    |
| **M7**    | GitHub Pages publishing                                 |
| **M8**    | Search, performance, accessibility, release hardening   |
| **M9**    | Offline content download/library                        |
| **M10**   | Android Capacitor application                           |
| **M11**   | Android CI/CD and signed builds                         |
| **M12**   | iOS application                                         |

**M0 is complete.** All other milestones are open. **M7 is partially wired up early**: the repository setting is
set to _GitHub Actions_ and [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) publishes
the current starter screen on every push to `main`, but the phase's own verification tasks (relative links, images,
KaTeX, Mermaid, mobile rendering, metadata) remain open.

**M3 (golden test suite) is partially started**: the test runner and the test layout are decided, and the fixture
invariants are covered by automated tests — but the renderer tests the milestone is really about cannot exist before
Phase 1.

---

## Out of scope: the Markdown editor

The roadmap once planned an editor — a "Live Markdown Editor" in Phases 21 and 22, ending with the ambition of
_"reading and writing the same document as two natural states of one experience"_. **That ambition is withdrawn.**

The decision is recorded in
[`docs/architecture/0004-editor-out-of-scope.md`](docs/architecture/0004-editor-out-of-scope.md). The short version:

- **The need is met elsewhere.** MarkText (MIT) is a fast live-preview editor, and there is a Capacitor-based
  Android port of it. Building a worse one here would be a poor use of the project's effort.
- **Adopting an editor core would mean two Markdown implementations.** A live-preview editor carries its own parser
  and rendering model, which is precisely what the architecture rules forbid. Keeping the reader and the editor in
  agreement forever is a cost nobody has volunteered to own.
- **MDHoriZon's value is elsewhere**: one Markdown core rendered identically in the browser, in Android WebView and
  in iOS WebView, behind a security boundary, with a user-controlled offline library.

What this means in practice:

- **Phases 0–20 are the whole plan.** Nothing in the roadmap is "future research" any more: every phase is meant to
  be finished.
- **No editor code and no editor dependency** is added to this repository. That replaces the old "do not touch
  Phases 21–22" guard, and it is easier to check.
- If an editor ever returns, it returns as a **separate project with its own roadmap**. The reading is not lost: the
  MarkText / Muya / Capacitor survey is in [`docs/references.md`](docs/references.md).

## Repository structure

Current state:

```text
MDHoriZon/
├── .github/
│   ├── ISSUE_TEMPLATE/              # bug report and feature/roadmap proposal forms
│   ├── dependabot.yml               # grouped minor/patch updates; majors reviewed by hand
│   ├── pull_request_template.md     # the checklist reviewers expect
│   └── workflows/
│       ├── ci.yml                   # format, lint, types, tests, build on every pull request
│       └── deploy-pages.yml         # builds and publishes dist/ to GitHub Pages
├── docs/
│   ├── architecture/                # decision records: why the project is built this way
│   │   ├── 0001-test-runner-and-test-layout.md
│   │   ├── 0002-reference-material-lives-outside-the-repo.md
│   │   ├── 0003-sanitization-policy.md
│   │   ├── 0004-editor-out-of-scope.md
│   │   └── README.md                # template, when a record is required, open decisions
│   ├── continuing-development.md    # prompt for handing the project to an AI agent
│   └── references.md                # curated sources, pinned revisions and findings
├── public/                          # static assets served as-is
│   ├── .nojekyll                    # tells GitHub Pages not to run Jekyll
│   ├── favicon.svg
│   └── icons.svg
├── src/                             # application code; the Markdown core will live in src/core/
│   ├── App.tsx                      # component tests live next to the code as *.test.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── assets/
├── tests/                           # cross-cutting tests and fixtures
│   ├── articles/                    # relative-link targets used by the fixtures
│   │   └── example.md
│   ├── assets/                      # assets referenced by the fixture (see its README)
│   │   ├── README.md
│   │   ├── example.png
│   │   ├── tall.png
│   │   └── wide.png
│   ├── fixtures/
│   │   └── Golden-Test-Document.md  # the rendering specification / regression fixture
│   ├── fixtures.test.ts             # guards the fixture invariants
│   ├── setup.ts                     # jest-dom matchers and Testing Library cleanup
│   └── vite-config.test.ts          # guards the GitHub Pages base path
├── .editorconfig
├── .gitattributes                   # LF everywhere; binary assets never converted
├── .nvmrc                           # Node version used by `nvm use`
├── .prettierrc.json
├── .prettierignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json                    # project references
├── tsconfig.app.json
├── tsconfig.node.json
├── tsconfig.test.json               # type-checks the tests with node + vite/client types
├── vite.config.ts                   # React plugin, VITE_BASE-aware base path, Vitest config
├── AGENTS.md                        # rules for human and AI contributors
├── CODE_OF_CONDUCT.md               # Contributor Covenant 2.1
├── CONTRIBUTING.md                  # entry point for new contributors
├── SECURITY.md                      # private vulnerability reporting
├── ROADMAP.md                       # the authoritative design document
├── LICENSE                          # GPL-3.0
└── README.md
```

The **target** structure — `src/core/{markdown,security,code,math,mermaid}`, `src/components/`, `src/content/`,
`src/offline/`, `src/styles/`, `docs/architecture/`, `.github/workflows/`, `android/`, `ios/` — is specified in
[`ROADMAP.md`](ROADMAP.md).

Directories are created **when the corresponding implementation begins**, not for appearance. Planned paths drawn
from the roadmap are not authorization to add empty folders.

---

## The Golden Test Document and fixtures

[`tests/fixtures/Golden-Test-Document.md`](tests/fixtures/Golden-Test-Document.md) is the **rendering
specification and regression fixture** for the project. It is intentionally broad and deliberately not beautiful:
its job is to expose rendering regressions across headings, inline formatting, links, images, lists, task lists,
blockquotes, code blocks (including an unknown language and an extremely long line), tables (including a 12-column
wide table), horizontal rules, escaping, KaTeX, Mermaid, frontmatter, raw HTML and security cases, nested content,
content mixing, offline content loading and accessibility expectations.

Rules for it:

- **Do not simplify it** because the current application does not yet support a feature. Unsupported sections
  become explicit roadmap/test targets.
- **Every new Markdown feature gets a section (or an entry) here**, plus an automated assertion where possible.
- The document must render successfully before a renderer milestone can be marked complete.

### Image cases in section 4

| Case           | Path / URL                                                      | Expectation                                                                                                                 |
| -------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Remote image   | `https://placehold.co/640x240/0b3d91/ffffff/png?text=MDHoriZon` | Loads over the network; must degrade gracefully when offline.                                                               |
| Relative image | `../assets/example.png` → `tests/assets/example.png`            | Resolved relative to the Markdown file; the file is committed.                                                              |
| Missing image  | `../assets/does-not-exist.png`                                  | **The file must never exist.** It is a negative test: broken image must not break the article, and `alt` text must survive. |
| Image as link  | `placehold.co` image inside `[ … ](https://github.com/)`        | An image wrapped in an anchor must render and be clickable as one unit.                                                     |

See [`tests/assets/README.md`](tests/assets/README.md) for the asset inventory and for how to regenerate
`example.png` with ImageMagick or GIMP.

### Fixing the dead placeholder host

The fixture originally used `https://via.placeholder.com/...`, a service that **no longer resolves** (requests fail
with no HTTP response at all), which is why the images appeared blank in the browser. The URLs were migrated to
[`placehold.co`](https://placehold.co), which was verified to return `HTTP 200` with `Content-Type: image/png`.

### Where to host images — options

| Option                                                                                                                          | Good for                                               | Trade-offs                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **`placehold.co`** _(currently used for the remote cases)_                                                                      | Throwaway placeholders, quick fixtures                 | Third-party availability; requires network.                                                                                                |
| **`dummyimage.com`**                                                                                                            | Same idea, alternative host, `&text=` syntax           | Same third-party dependency.                                                                                                               |
| **`picsum.photos`**                                                                                                             | Real-looking photos for visual/layout tests            | Returns JPEG, random per request.                                                                                                          |
| **Committed in the repo** (`tests/assets/`, `public/assets/`) — **recommended default**                                         | Anything an automated test or offline build depends on | Adds repository size; must be kept small.                                                                                                  |
| **GitHub itself** — `https://raw.githubusercontent.com/<user>/<repo>/<ref>/<path>` or a `github.com/.../blob/...?raw=true` link | Zero extra infrastructure; versioned with the code     | Served as `text/plain` with `Content-Disposition` unless the raw host is used; couples tests to a branch name; still a network dependency. |
| **GitHub Pages** (deploy your own `public/assets/` and reference `/MDHoriZon/assets/...`)                                       | Production content images after M7                     | Requires the Pages configuration to exist first.                                                                                           |
| **Object storage / CDN** (S3, Cloudflare R2, Backblaze B2)                                                                      | Large media libraries at scale                         | Cost, credentials, and a runtime dependency the offline mode must handle.                                                                  |

**Recommendation:** for anything a test, an offline bundle or a build depends on, commit the file — self-hosted
assets are the only ones that satisfy the project's offline requirement. Use a remote host only where "this must
load from the network" is the behavior under test (exactly the two remote cases above). If you prefer GitHub as
the host, use `raw.githubusercontent.com` pinned to a tag or commit SHA, never a moving branch, so the fixture
cannot change underneath a test run.

### Other fixture paths

`tests/fixtures/Golden-Test-Document.md` also references `../articles/example.md` as a **relative link** example,
which resolves to [`tests/articles/example.md`](tests/articles/example.md). That file exists and is deliberately
small: it is the target of the cross-directory relative link, it references the shared asset folder from a different
directory, and it links back to the fixture so the round trip can be verified — including after the content has been
downloaded for offline reading.

It is **not** a second rendering fixture. Rendering regressions belong in the Golden Test Document; this file only
proves that one document can link to another one and to shared assets. Keep both of its relative paths working.

---

## Bootstrap notes: how this repository was initialized

This section exists so that **nobody deletes the repository by accident**. Read it before running any scaffolding
command.

### The command that does _not_ work here

The roadmap suggests:

```bash
npm create vite@latest . -- --template react-ts
```

Run inside this repository, that command **fails safely**: `create-vite` refuses to write into a non-empty
directory and shows a three-option menu. The first option is pre-selected, so pressing <kbd>Enter</kbd> selects
**Cancel operation** and prints `Operation cancelled` — which is exactly what happened the first time. Nothing was
created and nothing was deleted.

### The trap

| Menu option                            | What it actually does                                                                                                                                                                                                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cancel operation** (default)         | Aborts immediately. Nothing is created, nothing is deleted. Safe.                                                                                                                                                                                                     |
| **Remove existing files and continue** | ⚠️ **Deletes every entry in the directory except `.git`** — `ROADMAP.md`, `LICENSE`, `.gitignore`, `tests/`, `src/`, `node_modules/` — and then scaffolds. Anything already committed can be restored from history, but **anything uncommitted is lost permanently**. |
| **Ignore files and continue**          | Keeps existing files and writes the template on top. Files whose names collide are **overwritten** (in this repository that means `.gitignore`, replacing the curated Capacitor/Android/iOS/secrets rules with the five-line Vite default).                           |

Two related flags behave the same way in non-interactive mode:

- `--overwrite` is the equivalent of _Remove existing files and continue_. **Never pass it.**
- `--no-interactive` on a non-empty directory simply **cancels**: there is no non-interactive "ignore" mode.

Two implementation details decide whether an accident is recoverable:

- _Remove existing files and continue_ preserves the `.git` directory (verified in the `create-vite` source), so the
  history and the index survive and committed work can be brought back with `git restore .`. **Uncommitted work
  cannot.** When this repository was initialized, `ROADMAP.md` had uncommitted edits — that option would have
  destroyed them silently.
- A directory containing **only** `.git` does not trigger the menu at all; `create-vite` treats it as empty.

### The procedure that was actually used (safe by construction)

Scaffold somewhere else, then copy in **only what is new**:

```bash
# 1. Scaffold into a throwaway directory, so no menu can ever touch existing files.
npm create vite@latest .vite-scaffold -- --template react-ts --no-interactive --eslint

# 2. Copy the template into the repository root, skipping every file that already exists.
#    --ignore-existing is what guarantees ROADMAP.md, tests/, .gitignore and LICENSE are untouched.
rsync -a --ignore-existing .vite-scaffold/ ./

# 3. Remove the throwaway directory.
rm -rf .vite-scaffold
```

Then these deliberate adjustments were applied:

1. `package.json` → `"name": "mdhorizon"` (the temporary directory name leaked into the package name).
2. `index.html` → `<title>MDHoriZon</title>`. The same temporary name is baked into the page title at scaffold
   time, so it must be fixed in **both** places; the leftover was only spotted once the site was published and the
   browser tab read `vite-scaffold`.
3. `package.json` → added a `typecheck` script (`tsc -b`).
4. `tsconfig.app.json` / `tsconfig.node.json` → added `"strict": true` explicitly, as required by Phase 0.
5. `.gitignore` → merged `dist-ssr/` and `*.local` from the Vite template into the existing, far more complete
   ignore file (which already covered `node_modules/`, `dist/`, Android/iOS build output, keystores and secrets).
6. Phase 0 was then closed on top of the scaffold: **Prettier** (`.prettierrc.json` + `.prettierignore`, with
   `ROADMAP.md` and `tests/fixtures/` excluded so the specification and the golden fixture stay byte-stable), the
   **GitHub Pages base path** in `vite.config.ts` (`/MDHoriZon/`, overridable with `VITE_BASE` so Capacitor builds
   are not blocked later), **`public/.nojekyll`**, and **`AGENTS.md`**.

Two more details worth knowing:

- **`--eslint` was passed on purpose.** `create-vite` 9 defaults new React projects to **Oxlint**, but Phase 0 of
  the roadmap requires **ESLint**. Without the flag you get an `.oxlintrc.json` and an `oxlint` lint script
  instead of `eslint.config.js`.
- **Sandboxed environments:** if `npm` dies with `EROFS: read-only file system, open '~/.npm/_cacache/...'`, the
  package cache is outside the writable area. Point it at the project instead:
  `npm_config_cache="$PWD/.cache/npm" npm install`. `.cache/` is already gitignored, and this changes nothing
  about the committed dependency versions.

### Rules for everyone (and for AI agents)

- **Never** run `npm create vite@latest .` in this repository again.
- **Never** pass `--overwrite`.
- **Never** choose _Remove existing files and continue_.
- If a tool offers to "start fresh" in a non-empty directory, scaffold into a temporary directory and copy files
  in with `rsync --ignore-existing`, exactly as above.
- Verify afterwards with `git status`: only the files you intended to change should appear.

---

## Contributing

Contributions are genuinely welcome — this project is public precisely so others can help it grow. Please read this
section before opening a pull request; it is short, and it exists so your work can be merged without friction.

### Ways to help

- **Implement roadmap tasks.** Pick an unchecked item from [`ROADMAP.md`](ROADMAP.md) and say so in the issue/PR.
- **Own an open decision.** The sanitization policy, the content model and the offline storage strategy are waiting
  for someone to propose an option (see [`docs/architecture/`](docs/architecture/README.md)).
- **Write end-to-end tests.** Unit and component coverage exists now, but nothing drives a real browser or a WebView
  yet (Phase 16).
- **Extend the fixture.** Add cases to the Golden Test Document that expose rendering regressions.
- **Report bugs with a fixture.** The best bug report is a new section in the fixture plus the observed vs
  expected rendering.
- **Security cases.** `javascript:` URLs, event handlers, dangerous SVG, malicious pasted HTML.
- **Accessibility and performance.** Heading hierarchy, focus management, contrast, bundle size, render latency.
- **Documentation.** Translations of this README, architecture notes under `docs/architecture/`, and clearer
  explanations of the security policy.

Not in scope: a Markdown editor (withdrawn — see [Out of scope](#out-of-scope-the-markdown-editor)), CMS features,
accounts, comments, or a rewrite of the architecture.

### Workflow

```bash
# 1. Fork wachin/MDHoriZon on GitHub.
# 2. Clone your fork and keep upstream configured.
git clone https://github.com/<your-user>/MDHoriZon.git
cd MDHoriZon
git remote add upstream https://github.com/wachin/MDHoriZon.git

# 3. Use the documented Node version and install exactly what the lockfile pins.
nvm use
npm ci

# 4. Branch from an up-to-date main.
git fetch upstream
git switch -c feat/short-description upstream/main

# 5. Make a small, focused change. Add or update the fixture if rendering behavior changes.
npm run dev          # manual check in the browser
npm run lint         # must pass
npm run build        # type-check + production build must pass

# 6. Commit with the project's style, then push.
git commit -m "feat: add responsive table wrapper"
git push -u origin feat/short-description
```

Then open a Pull Request against `main` of `wachin/MDHoriZon` and fill in the checklist below.

### Branch names

```text
feat/<short-description>     new behavior
fix/<short-description>      bug fix
chore/<short-description>    tooling, dependencies, config
docs/<short-description>     documentation only
test/<short-description>     tests and fixtures
```

### Commit messages

The roadmap defines the style; use the imperative mood and keep the subject short:

```text
chore: initialize vite react typescript project
feat: add markdown rendering pipeline
feat: add responsive markdown tables
feat: add code block copy button
feat: add offline content library
fix: handle relative markdown image paths
```

Keep commits small and reversible. Do not mix unrelated changes in one commit or one PR.

### Pull request checklist

Copy this into your PR description:

```markdown
## What

<!-- One paragraph: what this PR changes. -->

## Why

<!-- Link the roadmap phase/milestone or the issue it addresses. -->

## How it was verified

- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Checked manually in the desktop browser
- [ ] Golden Test Document still renders correctly (if the renderer is involved)
- [ ] New/updated fixture or test covers the change
- [ ] No unrelated files modified
- [ ] No secrets, keys or local machine configuration committed
```

### Project rules your PR must respect

- **One Markdown implementation.** Do not duplicate rendering logic and never add a separate web and mobile
  renderer.
- **The sanitizer is not optional.** Do not bypass the security layer, for performance or convenience.
- **Every supported Markdown feature gets a fixture/test.**
- **Keep the core independent from page-level UI.** Components stay small and reusable.
- **Preserve Android and iOS WebView compatibility.** Assume an older engine, touch input and no Node APIs.
- **Test both online and offline paths** whenever content loading changes.
- **Do not redesign the architecture** without documenting the reason (a note under `docs/architecture/` plus an
  explanation in the PR).
- **Do not introduce a heavy dependency** without evaluating bundle impact and justifying it.
- **Do not modify unrelated files.** Prefer separate PRs.
- **Run lint, tests and build before declaring work complete** — a feature is not done until the
  [golden rule](#the-golden-rule) is satisfied.
- **Never commit secrets**, signing keys, API keys or local machine configuration.

### Review process

- Small, focused PRs are reviewed fastest. If a change grows, split it.
- The maintainer may ask you to move a change into a later phase rather than reject it outright; the roadmap
  ordering is deliberate.
- Reviewers check correctness, cross-platform behavior, security, accessibility and roadmap alignment — not style
  preferences that ESLint/Prettier already decide.
- If CI fails, fix it in your branch; do not ask for a merge with failing checks.
- Be kind and specific in review comments. The
  [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) is the expected
  standard of behavior for issues and pull requests.

### Good first contributions

1. Extend the **Golden Test Document** with the edge cases you personally tripped over.
2. Add **renderer tests** for the first Phase 1 component, next to the component itself.
3. Propose the **sanitization policy** as a decision record before Phase 2 starts.
4. Add end-to-end browser coverage (Playwright) once there is a reader worth driving.
5. Start Phase 1: the reusable `MarkdownRenderer` and its centralized plugin configuration.

---

## Documentation map

| File                                                                                                                                         | Contents                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [`ROADMAP.md`](ROADMAP.md)                                                                                                                   | **Authoritative** design document: vision, phases 0–22, milestones, validation matrix, repository rules, future editor design. |
| [`README.md`](README.md)                                                                                                                     | This file: purpose, quick start, contribution guide, bootstrap history.                                                        |
| [`CONTRIBUTING.md`](CONTRIBUTING.md)                                                                                                         | The short version for new contributors: setup, what to work on, branch/commit conventions, review expectations.                |
| [`AGENTS.md`](AGENTS.md)                                                                                                                     | Rules for AI agents and human contributors: commands, architecture invariants, forbidden operations, commit style.             |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)                                                                                                   | Contributor Covenant 2.1, and how to report unacceptable behavior privately.                                                   |
| [`SECURITY.md`](SECURITY.md)                                                                                                                 | How to report a vulnerability privately, and what is in and out of scope.                                                      |
| [`docs/architecture/`](docs/architecture/README.md)                                                                                          | Decision records: _why_ the project is built this way, plus the list of open decisions.                                        |
| [`docs/architecture/0001-test-runner-and-test-layout.md`](docs/architecture/0001-test-runner-and-test-layout.md)                             | Why Vitest, and where each kind of test lives.                                                                                 |
| [`docs/architecture/0002-reference-material-lives-outside-the-repo.md`](docs/architecture/0002-reference-material-lives-outside-the-repo.md) | Why third-party projects are not vendored here, and how to keep a local reference copy.                                        |
| [`docs/architecture/0003-sanitization-policy.md`](docs/architecture/0003-sanitization-policy.md)                                             | The layered sanitization policy: no raw HTML, an unconditional sanitization stage, and an explicit URL policy.                 |
| [`docs/architecture/0004-editor-out-of-scope.md`](docs/architecture/0004-editor-out-of-scope.md)                                             | Why the Markdown editor ambition was withdrawn, and what that changes.                                                         |
| [`docs/architecture/0005-phase-2-security-policy.md`](docs/architecture/0005-phase-2-security-policy.md)                                     | The explicit element, attribute and URL-scheme lists, and the reviews behind them.                                             |
| [`docs/continuing-development.md`](docs/continuing-development.md)                                                                           | Ready-to-paste prompt for handing the project to an AI agent, and why it is written that way.                                  |
| [`docs/references.md`](docs/references.md)                                                                                                   | What to read in each study project, the pinned revision, what was verified and what is still unread.                           |
| [`tests/fixtures/Golden-Test-Document.md`](tests/fixtures/Golden-Test-Document.md)                                                           | Rendering specification and regression fixture.                                                                                |
| [`tests/assets/README.md`](tests/assets/README.md)                                                                                           | Fixture asset inventory and how to regenerate `example.png`.                                                                   |

If this README and the roadmap ever disagree, **the roadmap wins**; please open an issue so this file can be
corrected.

---

## Security

- The sanitization layer is part of the product's contract, not a hardening afterthought.
- Never commit secrets, tokens, keystores or signing material — `.gitignore` already covers the common cases, and
  CI will eventually scan for them.
- Untrusted Markdown must never be able to execute script, attach event handlers, or trigger `javascript:` URLs.
- If you find a vulnerability, **do not open a public issue containing a working exploit**. Use GitHub's private
  vulnerability reporting (Security → Advisories → _Report a vulnerability_) on the repository — see
  [`SECURITY.md`](SECURITY.md) — and include a minimal reproducing Markdown snippet.

---

## License

MDHoriZon is released under the **GNU General Public License v3.0** — see [`LICENSE`](LICENSE).

In practice this means:

- You may use, study, modify and redistribute the project, including commercially.
- If you distribute a modified version (including a hosted derivative), it must remain under GPL-3.0 and its
  source must be made available, with the original copyright notices preserved.
- **Forks are explicitly welcome** — the license is what keeps the project and all its derivatives open. If you
  fork it to build something else, please keep the license intact and, if it helps, link back to this repository.

By submitting a pull request you agree to license your contribution under the same terms.
