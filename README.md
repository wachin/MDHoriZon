# MDHoriZon

> **A Markdown reading and publishing engine that renders consistently on the web, inside Android WebViews and
> inside iOS WebViews — with an optional, user-controlled offline content library.**

[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
[![Status: website live](https://img.shields.io/badge/status-website%20live-blue)](#project-status)
[![PRs: welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)
[![Deploy to GitHub Pages](https://github.com/wachin/MDHoriZon/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/wachin/MDHoriZon/actions/workflows/deploy-pages.yml)

**Live:** <https://wachin.github.io/MDHoriZon/> — the real library, in Spanish (`/es/`) and English (`/en/`),
prerendered to HTML and published by GitHub Actions. See [Project status](#project-status).

MDHoriZon is **not** a blog CMS and **not** yet another Markdown editor. It begins as a Markdown **reader**:
one rendering core, reused unchanged across the desktop browser, the mobile browser, an Android application and an
iOS application, with offline reading available when the user explicitly asks for it.

The full design document lives in [`ROADMAP.md`](ROADMAP.md). This README is the practical entry point: what the
project is, how to run it, how to contribute, and how to avoid destroying the repository.

---

## Table of contents

- [What is MDHoriZon?](#what-is-mdhorizon)
- [Quick start](#quick-start)
- [Use MDHoriZon for your own tutorial site](#use-mdhorizon-for-your-own-tutorial-site)
  - [Publishing a new entry: step-by-step guide](#publishing-a-new-entry-step-by-step-guide)
- [Do it with an AI agent (prompt template)](#do-it-with-an-ai-agent-prompt-template)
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

> Do you want to publish **your own** Markdown tutorials with this engine instead of contributing to this
> repository? Read [Use MDHoriZon for your own tutorial site](#use-mdhorizon-for-your-own-tutorial-site)
> first: it explains the copy, the content folder, the frontmatter, the images and the deployment.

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

## Use MDHoriZon for your own tutorial site

MDHoriZon is the **engine**; the tutorials under `content/` are the content of the site published at
<https://wachin.github.io/MDHoriZon/>. You can use the same repository for your own tutorial site: take a
copy, replace `content/` with your Markdown, and publish it to GitHub Pages. The engine code does not
have to be touched, and nothing outside `content/` is needed to write a new tutorial.

### What you get

- A static site in **two languages** — `/es/…` (Spanish) and `/en/…` (English) — with a home page
  (newest first), a tag cloud, a search screen, a list per tag and one page per article.
- Markdown with **GitHub Flavored Markdown tables**, task lists, syntax-highlighted code with a copy
  button, **KaTeX maths**, **Mermaid diagrams**, relative images and links.
- Light and dark themes, a reading-progress bar, a table of contents and a heading navigator.
- Every page **prerendered to HTML** with its own title, description, canonical, Open Graph and
  `hreflang`; `sitemap.xml`, `robots.txt` and a 404 page that boots the app.
- An installable **PWA** (offline reading), a footer, a privacy and cookies page with the full cookie
  declaration and a cookie consent panel (accept all / reject all / configure; AdSense and Disqus load
  only after consent), an optional author byline and history block.
- Optional **Disqus comments** and an optional **Google AdSense** slot (both off unless configured and
  both behind the consent panel).
- Deployment to **GitHub Pages** through GitHub Actions.

### Publishing a new entry: step-by-step guide

Ready to write? The complete walkthrough is available in two languages:

- [Publishing a new entry](docs/publishing-a-new-entry/README.md) — **English**.
- [Publicar una nueva entrada](docs/publishing-a-new-entry/README.es.md) — **español**, para la
  comunidad hispanohablante.

Both guides explain, step by step and with terminal commands:

- where a new entry goes: `content/ES/<Programme>/<YYYYMMDD-topic>/<article>.md` — reusing an existing
  programme/theme or creating a new one — and its English version under `content/EN/`;
- how to prepare the **cover and the other images** in the entry's `images/` folder (the first image or
  video is the cover; the default cover is used when there is no media), and how to convert them to WebP;
- which **metadata** to write in the frontmatter: `description`, `tags`, `alternate`, and the optional
  `title`, `date`, `order` and `draft`;
- how to **translate the entry into English** and set the `alternate` links in both directions;
- how to **preview locally** with `npm run dev` and run the checks before publishing
  (`format:check`, `lint`, `typecheck`, `test`, `build`, `preview`);
- the `git` commands to **commit and push**, how to follow **CI** and **Deploy to GitHub Pages**, and how
  to verify the published URLs and their `hreflang` links;
- plus a checklist, optional helpers (`images-to-webp`, `metadata-drafts`) and common problems.

The same two guides are listed in the [Documentation map](#documentation-map) and in the repository tree
below.

### 1. Make your copy

Start from the command line (the copy keeps the engine and you replace the content):

```bash
git clone https://github.com/wachin/MDHoriZon.git my-tutorials
cd my-tutorials
git remote remove origin
# create an empty repository called my-tutorials on GitHub, then:
git remote add origin https://github.com/<your-user>/my-tutorials.git
git push -u origin main
```

You can also **Fork** the repository on GitHub and clone your fork. Either way, the repository name
becomes the site's address: `https://<your-user>.github.io/<your-repository>/`.

Requirements: Node.js `^20.19.0 || ^22.13.0 || >=24` (`nvm use` reads `.nvmrc`), npm 10+ and Git.

```bash
npm ci
npm run dev          # http://localhost:5173/ (Spanish) and http://localhost:5173/en/ (English)
npm run build && npm run preview   # the production build, to check it before publishing
```

The engine is **GPL-3.0**: you can use, modify and publish it under that licence; keep [`LICENSE`](LICENSE).

### 2. Remove the sample content and make the site yours

The articles live in `content/ES/` (Spanish) and `content/EN/` (English). To start clean:

```bash
rm -rf content/ES content/EN
mkdir -p content/ES
```

`content/` itself must exist; an empty library builds fine. (You can also delete only what is inside the
two folders.)

These parts belong to the original author — replace them before publishing:

| Part                                                                  | Where                                                                                                                                                                                                |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site name in the header                                               | [`src/components/SiteTitle.tsx`](src/components/SiteTitle.tsx)                                                                                                                                       |
| Name in page titles, `og:site_name` and the PWA                       | [`src/seo/head.ts`](src/seo/head.ts) (`SITE_NAME`), [`src/pwa/manifest.ts`](src/pwa/manifest.ts) (`APP_NAME`), [`index.html`](index.html)                                                            |
| Footer links, email, copyright line, privacy link and cookie settings | [`src/components/Footer.tsx`](src/components/Footer.tsx), [`src/i18n/texts.ts`](src/i18n/texts.ts)                                                                                                   |
| Privacy and cookies text (with the cookie declaration)                | [`src/privacy/privacy.es.md`](src/privacy/privacy.es.md), [`src/privacy/privacy.en.md`](src/privacy/privacy.en.md)                                                                                   |
| History block shown under every article                               | it only appears when the two articles named in [`src/core/content/history.ts`](src/core/content/history.ts) exist; delete them with the sample content, or write your own at those two ids           |
| Default cover, favicon and PWA icons                                  | [`public/images/default-cover.webp`](public/images/default-cover.webp), [`public/favicon.svg`](public/favicon.svg), [`public/icons/`](public/icons/)                                                 |
| AdSense verification and publisher                                    | the `google-adsense-account` meta and the early conditional `adsbygoogle.js` loader in [`index.html`](index.html); delete [`public/google28242c9a5701a052.html`](public/google28242c9a5701a052.html) |
| Colours                                                               | [`src/styles/theme.css`](src/styles/theme.css)                                                                                                                                                       |
| Optional services                                                     | repository variables `VITE_ADSENSE_SLOT` and `VITE_DISQUS_SHORTNAME` (leave both unset for no ads and no comments; both load only after consent)                                                     |

More details about each of those files are in
[Where to edit the site's own text and links](#where-to-edit-the-site-own-text-and-links). If the two
history articles are deleted, the "history of the page" block disappears and nothing else changes
(the code checks that they exist). To have your own history block, create your two history articles at
the ids in `src/core/content/history.ts`, or change those two ids.

### 3. How the content is organised

> **Step by step:** [Publishing a new entry](docs/publishing-a-new-entry/README.md) (English) ·
> [Publicar una nueva entrada](docs/publishing-a-new-entry/README.es.md) (español) is the complete
> walkthrough: the folders, the cover and images, the metadata, the English translation and the
> commands to publish.

```text
content/
  ES/                                 ← language: ES (Spanish) or EN (English)
    Gimp/                             ← programme: the topic or application
      20260115-Fondo-transparente/    ← date folder: the name starts with YYYYMMDD
        fondo-transparente.md         ← the tutorial
        images/                       ← its images, referenced from the .md
          portada.webp
          paso-1.webp
```

| Part                          | Meaning                                                                                                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ES` or `EN`                  | Language of the article: `ES` publishes under `/es/…`, `EN` under `/en/…`.                                                                                                              |
| `Gimp`                        | **Programme** — the application or topic. It is shown before the date on the cards (for example «Gimp · 15 de enero de 2026») and groups the article. Use one folder per topic.         |
| `20260115-Fondo-transparente` | **Date folder** — its name must start with eight digits `YYYYMMDD` that form a real date. That date is shown on the card and orders the home page (newest first). What follows is free. |
| `fondo-transparente.md`       | The tutorial. Only `.md` files become articles; its name is part of the URL.                                                                                                            |
| `images/`                     | Its images, beside the `.md` file.                                                                                                                                                      |

- The **URL** comes from the path: `content/ES/Gimp/20260115-Fondo-transparente/fondo-transparente.md`
  becomes `/es/gimp/20260115-fondo-transparente/fondo-transparente/` under your site's base path. Each
  segment is slugified: lowercase, accents removed, spaces and symbols turned into `-`.
- The **title** is the first `# Heading` inside the Markdown — the page shows it as the article's title
  and in the browser tab. Use `##` … `######` for the rest of the headings. `title:` in the frontmatter
  overrides it; a file with no heading falls back to its file name.
- Sub-folders between the programme and the file are allowed and become part of the URL (the real
  library has, for instance, `Inteligencia-Artificial/Open-AI/…`). The simple
  `content/<LANG>/<Programme>/<YYYYMMDD-name>/<file>.md` shape above is the easiest to follow.
- A folder that does not start with a real date is still a grouping folder; its articles have no date
  unless they set one in the frontmatter.

### 4. Frontmatter: the optional metadata at the top

A document needs **no frontmatter at all**. When you add one, it goes between two `---` lines at the very
top of the `.md` file:

```markdown
---
description: 'A one-line summary of what the tutorial gives you.'
tags:
  - gimp
  - edición de imágenes
  - quitar fondo
alternate: EN/Gimp/20260115-Transparent-Background/transparent-background
---

# Cómo quitar el fondo de una imagen en GIMP

The text of the tutorial…
```

| Field         | Value            | What it does                                                                                                                                                                                                    |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description` | text             | The summary on the cards and in search results, and the page's `<meta name="description">` and social description. It is **not** repeated at the top of the article. Quote it if it contains `:` or `#`.        |
| `tags`        | list of texts    | Labels for the tag cloud, the tag lists and search. Lowercase is the house style; accents and spaces are fine (`- diseño gráfico`).                                                                             |
| `alternate`   | text             | The **id** of the same article in the other language: its path under `content/` without `.md` (for example `EN/Gimp/20260115-…/file`). Set it in both languages so the ES \| EN selector opens the translation. |
| `title`       | text             | Overrides the title taken from the first `#` heading.                                                                                                                                                           |
| `date`        | `YYYY-MM-DD`     | Overrides the date taken from the date folder's name (if both exist and differ, a warning is reported and the frontmatter wins).                                                                                |
| `order`       | number           | A manual ordering number for the content model (lower first); the home page still lists newest first by date.                                                                                                   |
| `draft`       | `true` / `false` | `true` keeps the article out of the site: not in the home, search or tags, and not built.                                                                                                                       |

- There is no `tag:` (singular) or `category:`: the programme is the folder, and the tags are `tags`.
  Unknown fields are ignored with a warning (the tests and the build report them).
- **Translations**: create the article again under `EN/` with its own title, description and tags, and
  point `alternate` at each other. If an article has no translation, the ES \| EN selector goes to the
  other language's home. Each language has its own tag cloud and its own search.

### 5. Images

Put images in an `images/` folder beside the article's `.md` and reference them with a **relative** path
(any relative sub-folder works, as long as it is inside `content/`):

```markdown
![Captura con el menú de GIMP](images/paso-1.webp)
```

- The **first image** (or the first video link) in the article is the card's cover on the home page.
  Without one, the default cover [`public/images/default-cover.webp`](public/images/default-cover.webp) is
  used — replace that file to change it.
- Prefer **WebP**: smaller files with the same quality. The repository's converter turns
  `.jpg/.jpeg/.png` into WebP and rewrites the Markdown references: `node tools/images-to-webp.mjs`
  (requires ImageMagick; add `--dry-run` to only see what it would change). Saving as WebP from your
  editor works too; SVG is kept as is.
- Everything under `content/` that is not Markdown (images, PDFs, …) is copied to the built site, so
  relative links to it work.
- Do not paste HTML `<img>` or `<iframe>`: raw HTML in the Markdown is not rendered (it is the engine's
  security boundary); use Markdown images and links instead.

### 6. Markdown you can use

- **GitHub Flavored Markdown**: headings with linkable anchors, lists and task lists, blockquotes,
  tables (they scroll sideways on a phone), strikethrough, autolinks, and fenced code blocks with syntax
  highlighting and a copy button.
- **Maths with KaTeX**: inline `$…$` and display `$$…$$`.
- **Mermaid diagrams**: a fenced code block tagged `mermaid`:

  ````markdown
  ```mermaid
  graph TD
    A[Inicio] --> B[Publicar]
  ```
  ````

- **Video links** on a line of their own (YouTube) show the still image with a play button; YouTube is
  contacted only when the reader presses play.
- The [Golden Test Document](tests/fixtures/Golden-Test-Document.md) is the reference for every
  supported construct; [`ROADMAP.md`](ROADMAP.md) lists what is done and what is still pending.

### 7. Publish it on GitHub Pages

1. Push the repository to GitHub (the steps in section 1 already do).
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run **Deploy to GitHub Pages** from the Actions tab). The workflow
   [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) runs `npm ci`, builds and
   publishes `dist/`.
4. Open `https://<your-user>.github.io/<your-repository>/`.

The workflow takes the base path and the site origin from GitHub Pages itself, so a repository with a
different name, a `username.github.io` repository or a custom domain deploys with the right links
without editing any configuration. A local production build uses the default base `/MDHoriZon/`; to
check a local build for another repository name:

```bash
VITE_BASE=/my-tutorials/ npm run build && npm run preview
```

Optional repository variables (**Settings → Secrets and variables → Actions → Variables**):

| Variable                | Effect                                                                                                                                                                                                                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_ADSENSE_SLOT`     | Shows the AdSense unit in the home sidebar with that slot id, and only after the visitor allows advertising. Leave it unset for no ads — and if you do not use AdSense at all, remove the meta and early loader in `index.html`, `AdSenseScript`/`AdSlot` and the advertising category. |
| `VITE_DISQUS_SHORTNAME` | Loads Disqus comments under the articles for that forum shortname, and only after the visitor allows comments. Leave it unset for no comments (and remove the comments category if unused).                                                                                             |
| `VITE_SITE_ORIGIN`      | Normally supplied by the workflow from GitHub Pages. Set it only for a local build or a special domain, for example `https://your-domain.example`.                                                                                                                                      |

Continuous integration: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs `format:check`,
`lint`, `typecheck`, the tests and the build on every push.

### 8. Keeping more than one site

One repository is one site. For another tutorial site, make another copy of the repository (or fork it)
and replace its `content/`; the engine code, the workflows and the configuration are the same. Your
articles live only in your repository. If you want to take engine updates later, pull from
`https://github.com/wachin/MDHoriZon.git` and keep your `content/` and the files listed in section 2.

If you prefer an AI coding agent to do the site-specific changes and checks, use the
[prompt template](#do-it-with-an-ai-agent-prompt-template).

### 9. Dependency updates (Dependabot)

The repository carries a Dependabot configuration, [`.github/dependabot.yml`](.github/dependabot.yml).
**Dependabot is part of GitHub itself** — it is not an external service and not a program in this
repository, and it needs no secret or key: it runs on GitHub's servers under your GitHub account and
appears as the `dependabot[bot]` user.

What it looks at:

- the npm packages the engine uses, listed in `package.json` and `package-lock.json`;
- the GitHub Actions used by the workflows, in `.github/workflows/`.

Where the information comes from:

- new versions of the npm packages come from the **npm registry** (`registry.npmjs.org`);
- new versions of the actions come from each action's own repository on GitHub (for example
  `actions/checkout` and `actions/setup-node`);
- the **security alerts** come from the **GitHub Advisory Database**, the known vulnerabilities that
  GitHub collects.

How it behaves in this repository: it checks **once a month** (the first day of the month), and when it
finds updates it opens **pull requests** — at most five at a time — and nothing else:

- minor and patch updates of development packages arrive in one grouped pull request, those of
  production packages in another, and the actions in a third group;
- **major versions are deliberately ignored**: a new major can break things, so it is upgraded by hand
  after reading its migration guide;
- each pull request runs the CI (format, lint, types, tests and build). If you do not merge it, `main`
  and the live site stay exactly as they are; merging it deploys like any other change;
- the security alerts are listed in the repository's **Security → Dependabot alerts**, and GitHub
  notifies you through your GitHub account (email or the notification bell, according to your
  notification settings). Nothing is sent by the site itself and no visitor is involved.

**On a fork**, Dependabot version updates are **not enabled automatically**: the fork owner has to turn
them on in _Settings → Code security → Dependabot version updates_ (GitHub then follows the
`dependabot.yml` that arrived with the fork). The Dependabot alerts and security updates are separate
switches in the same settings area. To change the schedule, edit the `schedule` of the two entries in
`dependabot.yml` (`monthly`, `weekly` or `daily`; `day:` only applies to weekly); to stop version
updates altogether, delete that file. Keeping dependencies current matters: an outdated library is one
of the ways a site gets compromised, and the monthly pull requests are a cheap way to keep the engine
up to date without upgrading blindly. See the GitHub documentation on
[configuring Dependabot version updates](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates).

---

## Do it with an AI agent (prompt template)

If you want an AI coding agent to finish adapting the site for you — the metadata, the branding, the
footer, the privacy page, the tests and the checks — use the prompt below. **Before you start**, make sure
that:

- you have already **forked or copied** the repository (see
  [Use MDHoriZon for your own tutorial site](#use-mdhorizon-for-your-own-tutorial-site));
- you have already **removed the contents of `content/ES` and `content/EN`**;
- you have already put **your own tutorials** in `content/ES` (Spanish) and, if you want English versions
  as well, their translations in `content/EN`, each with its pictures in the `images/` folder beside the
  article's `.md` file.

If that is not done yet, do it first: those are your files, and only you know which ones make up your
site. The agent should not be the one choosing or deleting your tutorials.

Then copy the prompt below, **replace every value between `<…>` with your own data** (delete the lines
that do not apply), and paste it into your AI agent from the repository root. The angle brackets and the
examples are meant to be replaced, not kept.

```text
You are an AI coding agent working in this repository, which is a copy of MDHoriZon — a Markdown
publishing engine that builds a static, bilingual tutorial site (Spanish under /es/, English under
/en/) and deploys it to GitHub Pages.

Before starting, read AGENTS.md, README.md (especially "Use MDHoriZon for your own tutorial site" and
"Where to edit the site's own text and links") and ROADMAP.md, and read the code you touch. Follow
AGENTS.md: no new dependencies, do not weaken the sanitizer or any security boundary, add or update
tests for every change, and keep formatting, lint, types, tests and the build green.

I have already removed the original sample content from content/ES and content/EN and put my own
tutorials in content/ES (Spanish) and, optionally, content/EN (English translations), with each
article's images in an images/ folder beside its .md file. Do not delete, rename or move my tutorials.

My data (this list is the source of truth for the changes):

- Site name in the header: <SITE NAME, for example "Mis Tutoriales">
- Initials shown in the header on phones (below 40 rem): <INITIALS, for example "MT">
- Author name for the article byline: <AUTHOR NAME>
- Footer links, one per line, as "label: URL" (write NONE if I want no links):
    <X: https://x.com/my-user>
    <Facebook: https://www.facebook.com/my-user>
    <Instagram: https://www.instagram.com/my-user/>
    <YouTube: https://www.youtube.com/@my-user>
    <GitHub: https://github.com/my-user/my-repo>
- Contact email: <EMAIL>
- Copyright line in the footer: <for example, "© 2027 <AUTHOR NAME> · GPL-3.0">
- Do I have English translations in content/EN? <yes / no>
- Do I want the "history of the page" block shown under every article? <no / yes>. If yes, here is my
  text in Spanish and in English (and I will put the images in their images/ folders):
    Spanish: <TEXT OR "see the attached file">
    English: <TEXT OR "see the attached file">
- Do I use Google AdSense? <no / yes, slot id: ...>. If no, remove the AdSense meta tag, the early
  adsbygoogle loader from index.html, the AdSense components and the advertising category (panel,
  texts and cookie tables), and public/google28242c9a5701a052.html.
- Do I use Disqus comments? <no / yes, shortname: ...>. If no, remove the comments category and its
  rows too.
- Other branding I want: <default cover, favicon/icons, colours, anything else; or NONE>

Tasks:

1. Review my content under content/ES and content/EN without changing my text:
   - check that each article follows content/<LANG>/<Programme>/<YYYYMMDD-name>/<file>.md with its
     images in an images/ folder and referenced by relative paths;
   - check the Markdown for anything that will not render (raw HTML, broken relative images or links)
     and report it instead of silently editing my prose;
   - for each article that lacks a description or tags, add them from its title and content: a one-line
     description (about 150 characters, using the article's own words) and 1 to 5 concrete, lowercase
     tags (multi-word tags are allowed, such as "diseño gráfico"). For a Spanish/English pair use
     equivalent tags (for example "diseño gráfico" / "graphic design"), and make both articles'
     "alternate" fields point at each other. Do not rewrite, summarise or translate my tutorials
     unless a missing translation is listed in my data.
   - if content/EN exists, check that every English article mirrors a Spanish one and report which
     articles have no translation (do not write the missing translations unless I asked above).

2. Make the site mine, following the README section "Where to edit the site's own text and links":
   - set the header name and initials in src/components/SiteTitle.tsx;
   - set SITE_NAME in src/seo/head.ts, APP_NAME and the manifest description in src/pwa/manifest.ts,
     and the <title> and metadata in index.html, to my site and name (leave the AdSense loader alone
     unless you answered no above);
   - update the footer links, the email, the copyright line, the privacy link text and the
     "cookie settings" text in src/components/Footer.tsx and src/i18n/texts.ts (the English and
     Spanish entries);
   - adapt the cookie consent panel and its explanation in src/i18n/texts.ts (keys noticeLabel,
     noticeText, noticeAcceptAll, noticeRejectAll, noticeConfigure, noticeSave, noticeBack,
     noticeCancel, consentSettingsTitle, consentSettingsIntro, consentNecessaryTitle,
     consentNecessaryText, consentAdsTitle, consentAdsText, consentCommentsTitle,
     consentCommentsText, consentServices, cookieSettings, commentsConsent, commentsEnable) and in
     src/components/PrivacyNotice.tsx if your site stores different data or offers different
     services; keep the consent store in src/core/consent/consent.ts (key mdhorizon:consent,
     six-month window) and the early AdSense loader in index.html in sync;
   - rewrite the privacy and cookies page in src/privacy/privacy.es.md and
     src/privacy/privacy.en.md so it describes this site: the cookie declaration must match what the
     site really uses (read the code and measure the live site: own localStorage keys, service-worker
     caches, Google AdSense cookies, Disqus and its partners, the YouTube facade, GitHub Pages) and
     use my contact email; mention only the third parties that are really used, update the tables if
     you add or remove a service, and keep both languages in step;
   - handle the history block according to my answer: if "no", delete the two history articles from
     content/ and make sure nothing else refers to them; if "yes", replace their text and images with
     mine at the ids in src/core/content/history.ts, keeping the <!-- leer-mas --> marker in both
     languages;
   - remove author-specific files that I do not use (the AdSense meta/loader/verification file if
     unused, the old history, the old default cover or icons if I gave you my own), keep LICENSE
     (GPL-3.0), and
     leave the engine behaviour, routes, language logic and security layer untouched.

3. Update the tests that hard-code the original author's content (article paths in the App tests, the
   footer's URLs and email, the history ids/fixtures, the privacy page expectations and any text that
   names the old site) so they check my content instead. Never delete or weaken tests of rendering,
   security, accessibility, routes, the language separation or the content model; all of them must
   pass with my content.

4. Run and fix until all of these pass: npm run format:check, npm run lint, npm run typecheck,
   npm test and npm run build. Then serve the build with npm run preview and check the home page
   (/es/ and /en/), one article, a tag list, the privacy page, the consent panel (first visit,
   reject, configure, accept, reopen from the footer) and a phone-sized viewport; confirm that no
   third-party request is made before a choice; fix what looks broken.

5. Do not commit secrets. You may commit locally on a branch, but do not push and do not change the
   repository settings. At the end tell me:
   - what you changed and why (a short list per file);
   - what I still have to do by hand on GitHub: Settings → Pages → Build and deployment → Source:
     GitHub Actions; any optional repository variable (VITE_ADSENSE_SLOT, VITE_DISQUS_SHORTNAME,
     VITE_SITE_ORIGIN) — the base path and the site origin are taken from GitHub Pages
     automatically; if you keep AdSense, check AdSense → Privacy & messaging that the EEA/UK consent
     message (Google's certified CMP) is configured, because the site only loads AdSense after the
     visitor accepts advertising and its own panel is not Google's CMP;
   - every content problem you found but did not fix (missing translations, broken images, drafts),
     with the file and what I should write.
```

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

| What                                                  | Where                                                                                                                                                                                                                                          | Notes                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| History of the page (Spanish)                         | [`content/ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina.md`](content/ES/Varios/20190801-Historia-de-esta-pagina/Historia-de-esta-pagina.md)                                                                               | Markdown; its images are in `images/` beside it. Also an article at `/es/varios/20190801-historia-de-esta-pagina/historia-de-esta-pagina/`.                                                                                                                                                                            |
| History of the page (English)                         | [`content/EN/Miscellaneous/20190801-History-of-this-page/History-of-this-page.md`](content/EN/Miscellaneous/20190801-History-of-this-page/History-of-this-page.md)                                                                             | Markdown; its images are in `images/` beside it. Keep both languages in step; `alternate` links them.                                                                                                                                                                                                                  |
| Privacy and cookies page (Spanish)                    | [`src/privacy/privacy.es.md`](src/privacy/privacy.es.md)                                                                                                                                                                                       | Markdown, including the cookie declaration; published at `/es/privacy/`.                                                                                                                                                                                                                                               |
| Privacy and cookies page (English)                    | [`src/privacy/privacy.en.md`](src/privacy/privacy.en.md)                                                                                                                                                                                       | Markdown, including the cookie declaration; published at `/en/privacy/`.                                                                                                                                                                                                                                               |
| The page that renders them                            | [`src/components/PrivacyPage.tsx`](src/components/PrivacyPage.tsx)                                                                                                                                                                             | A fixed page, not an article: no comments, no history block, not in the index, tags or search. `/privacy/` is the Spanish alias (canonical to `/es/privacy/`).                                                                                                                                                         |
| Cookie consent panel                                  | [`src/components/PrivacyNotice.tsx`](src/components/PrivacyNotice.tsx), [`src/core/consent/consent.ts`](src/core/consent/consent.ts), [`src/i18n/texts.ts`](src/i18n/texts.ts) keys `notice*`, `consent*`, `cookieSettings`                    | First visit and again after six months or a `CONSENT_VERSION` change: Accept all / Reject all / Configure; `mdhorizon:consent` stores the choices and date. «Configurar cookies»/«Cookie settings» in the footer reopens it in settings; the panel is hidden from prerender and, automatically, from the privacy page. |
| Consent-gated third parties                           | [`src/components/AdSenseScript.tsx`](src/components/AdSenseScript.tsx), [`src/components/AdSlot.tsx`](src/components/AdSlot.tsx), [`src/components/Comments.tsx`](src/components/Comments.tsx), the early loader in [`index.html`](index.html) | No third-party script is requested before consent. Keep the early loader's key, version and six-month window in sync with [`src/core/consent/consent.ts`](src/core/consent/consent.ts).                                                                                                                                |
| Footer links: X, Facebook, Instagram, YouTube, GitHub | [`src/components/Footer.tsx`](src/components/Footer.tsx), the `OUTSIDE` list                                                                                                                                                                   | Each entry has a `label` (the name shown on hover and read by screen readers) and an `href` (the address).                                                                                                                                                                                                             |
| Contact email                                         | [`src/components/Footer.tsx`](src/components/Footer.tsx), the `EMAIL` constant                                                                                                                                                                 | It feeds the footer's `mailto:` link and its label. The privacy page also names the address in its own Markdown.                                                                                                                                                                                                       |
| The "site" icon (globe)                               | [`src/components/Footer.tsx`](src/components/Footer.tsx)                                                                                                                                                                                       | It always links to the active language's home (`/es/` or `/en/`); there is no address to edit.                                                                                                                                                                                                                         |
| Footer copyright line                                 | [`src/i18n/texts.ts`](src/i18n/texts.ts), key `footerCopyright`                                                                                                                                                                                | There is an English entry and a Spanish entry; change both.                                                                                                                                                                                                                                                            |
| "Privacy and cookies" link text                       | [`src/i18n/texts.ts`](src/i18n/texts.ts), key `privacyLink`                                                                                                                                                                                    | Also in both dictionaries.                                                                                                                                                                                                                                                                                             |
| "Cookie settings" link text                           | [`src/i18n/texts.ts`](src/i18n/texts.ts), key `cookieSettings`                                                                                                                                                                                 | The footer button that reopens the consent panel; also in both dictionaries.                                                                                                                                                                                                                                           |

The **history of the page** that appears under every article is those two Markdown files (Spanish and
English): the excerpt shown by default goes from the top down to the line `<!-- leer-mas -->`; everything below
that line is what the "Leer más…" / "Read more…" button reveals. The code that finds the two files is
[`src/core/content/history.ts`](src/core/content/history.ts) (the ids of the two articles) and the block that
renders them is [`src/components/HistoryBlock.tsx`](src/components/HistoryBlock.tsx). The history is not repeated
on its own page.

After changing any of these, run `npm run build` (or `npm run dev` / `npm run preview`) to see the result, and
`npm test` — the privacy page, the consent panel and its store, the ad slot, comments, the history block and the
footer are covered by tests. If you add or remove a third-party service, update the consent panel texts and the
cookie declaration tables together, and check that no script loads before consent.

---

## What MDHoriZon is and is not

### In scope

Markdown rendering, a responsive reading experience, Markdown-based publishing, static deployment to GitHub
Pages, a small author-site layer (a privacy page, a footer, an optional history block, optional third-party
comments) and, later, a Capacitor application for Android/iOS and an optional offline content library.

### Explicitly deferred

These must **not** distract the implementation: user accounts and authentication, payments, a full CMS, a cloud
database, a server runtime (the site is statically prerendered at build time), a complex authoring interface,
and a complete Markdown editor. Comments and sharing are not built in: the optional Disqus comments and the
footer's social links are third-party embeds and links the site owner configures.

The last point matters, and it is stronger than "deferred": the editor is **out of scope** — see
[Out of scope: the Markdown editor](#out-of-scope-the-markdown-editor).

---

## Features

### What the site does today

- **Markdown and GitHub Flavored Markdown**: headings with anchors, lists and task lists, tables that
  scroll on a phone, blockquotes, code with syntax highlighting and a copy button, autolinks.
- **KaTeX maths** (`$inline$`, `$$display$$`) and **Mermaid diagrams**, loaded lazily; a failure never
  breaks the article.
- **Images and relative links** resolved against the document, lazy images with alt text and a default
  cover; raw HTML from a document never reaches the DOM (sanitised).
- **One core, every target**: the same rendering pipeline for the site, the prerendered pages and the
  future WebView applications.
- **Reading experience**: light and dark themes, typography, table of contents, heading navigator,
  reading progress, skip link and focus styles, `prefers-reduced-motion`.
- **Bilingual site**: `/es/` and `/en/` libraries with separate titles, descriptions, tags, search and
  tag clouds; ES | EN selector, canonical URLs and `hreflang`.
- **Content model**: folders carry language, programme and date; optional frontmatter; drafts; relative
  images; translations through `alternate`.
- **Home page**: newest first, 50 entries per page with “See more…”, a responsive mosaic (2, 3, 4, 5 or
  6 per row), a sidebar with the tag cloud and an optional AdSense unit, “Recently read” and bookmarks.
- **Tags**: a tag cloud (45 tags plus “See more…”), a list of exactly the articles carrying a tag, and
  the article's own tags in its header.
- **Search**: accent- and case-insensitive AND search over the readable text of title, tags,
  description and body (Markdown marks and URLs are cleaned away), a `tag:` operator, exact words in
  double quotes (`"jack"` finds jack and JACK but not qjackctl; `"JACK"` is the same as `"jack"`),
  marked matches, and a per-word breakdown in each result — `palabra (n)  tag (n)`: occurrences in
  the readable text and how many tags contain it — plus up to four preview lines with the searched
  words highlighted (shared lines once), with «Mostrar más»/«Mostrar menos» for the rest in the
  search page; the header dropdown stays compact with the counts and its «Cómo buscar» tutorial
  explains the quotes; separate results per language.
- **Each article**: byline linked to the history of the page in its language, the history block with
  “Leer más…”, related articles, previous/next pager, optional Disqus comments.
- **Publishing**: every route prerendered to HTML with its own head (title, description, canonical,
  Open Graph, `hreflang`); `sitemap.xml`, `robots.txt`, a `404.html` that boots the app; GitHub Pages
  deployment with the base path and origin reported by Pages.
- **PWA**: installable web manifest and a service worker that precaches the shell for offline reading.
- **Fixed pages and footer**: privacy and cookies in both languages with the full cookie declaration,
  a consent panel (accept all / reject all / configure; AdSense and Disqus only load after consent,
  remembered for six months and reopened from the footer), a footer with icon links and a copyright
  line, a history block that can be removed with its two articles.
- **Tests and CI**: Vitest over the rendering core, security, content model, routes, accessibility,
  PWA and the site's features; GitHub Actions runs format, lint, types, tests and build on every push.
- **Golden Test Document** and its fixtures remain the rendering contract.

### What is still pending

The authoritative checklist is [`ROADMAP.md`](ROADMAP.md): the offline content library (Phase 17),
Android and iOS packaging (Phases 18–20), the device measurements of Phase 14 and the Android/iOS
columns of the cross-platform matrix (Phase 16), plus a few manual publishing tasks (Search Console,
custom-domain decision).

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

**The site is live**: <https://wachin.github.io/MDHoriZon/> — the real library in Spanish and English,
with its own URLs, search, tags, themes, history block, privacy page and PWA, prerendered to HTML and
deployed to GitHub Pages. The engine, the content model, the rendering core, the security boundary,
search, language separation and publishing are implemented; the roadmap records the exact checklist
(Phases 0–13, 15 and 23–33 are complete, as is Phase 14's bundle split and image optimisation).

What remains is listed in [`ROADMAP.md`](ROADMAP.md): the offline content library (Phase 17), Android
and iOS packaging (Phases 18–20), the device measurements of Phase 14, the Android/iOS columns of the
matrix (Phase 16), some sanitization and manual publishing items.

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

The website work through **M8** is done except for the specific tasks listed above; **M9** (the offline
library) and **M10–M12** (Android and iOS) are still open.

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

```text
MDHoriZon/
├── .github/
│   ├── ISSUE_TEMPLATE/              # bug report and feature/roadmap proposal forms
│   ├── dependabot.yml               # monthly grouped minor/patch updates; majors reviewed by hand
│   ├── pull_request_template.md     # the checklist reviewers expect
│   └── workflows/
│       ├── ci.yml                   # format, lint, types, tests, build on every push
│       └── deploy-pages.yml         # builds and publishes dist/ to GitHub Pages
├── content/                         # THE LIBRARY: your tutorials, replaceable with your own
│   ├── ES/                          # <Programme>/<YYYYMMDD-name>/<file>.md + images/
│   └── EN/                          # the same, in English (optional translations)
├── docs/
│   ├── architecture/                # ADRs 0001–0028 + index (why the project is built this way)
│   ├── content-metadata.md          # generated drafts of the author's metadata (not written to content)
│   ├── continuing-development.md    # prompt for handing the project to an AI agent
│   ├── publishing-a-new-entry/      # step-by-step guide to writing and publishing an entry (EN + ES)
│   └── references.md                # curated third-party sources, pinned revisions
├── public/                          # served as-is: favicon, PWA icons, default cover, .nojekyll
├── scripts/
│   ├── prerender.mjs                # writes every route's HTML, sitemap.xml, robots.txt, 404.html
│   └── validate-matrix.mjs          # headless Chromium checks of the built site
├── src/
│   ├── assets/                      # relative-URL resolution for document assets
│   ├── components/                  # MarkdownRenderer, ArticleView, HeaderSearch, Footer, PrivacyPage, ...
│   ├── core/
│   │   ├── consent/                 # cookie consent store (mdhorizon:consent, six-month window)
│   │   ├── content/                 # content model: article, frontmatter, manifest, search, URLs, history
│   │   ├── markdown/                # unified/remark/rehype pipeline and the sanitizer
│   │   ├── mermaid/                 # the Mermaid boundary
│   │   ├── navigation/              # reading state, headings, heading navigator data
│   │   └── theme/                   # theme preference
│   ├── i18n/                        # es/en dictionary, language helpers, dates
│   ├── privacy/                     # privacy page Markdown with the cookie declaration (ES + EN)
│   ├── pwa/                         # web manifest, service worker, registration
│   ├── seo/                         # page head, sitemap, robots
│   ├── styles/                      # theme.css (the only file that names colours), markdown.css
│   ├── App.tsx, main.tsx, entry-server.tsx, index.css
├── tests/                           # cross-cutting tests and fixtures
│   ├── fixtures/                    # the Golden Test Document
│   ├── articles/                    # relative-link targets used by the fixtures
│   └── *.test.ts                    # content library, lazy loading, prerender, config guards
├── tools/
│   ├── images-to-webp.mjs           # converts content images to WebP and rewrites references
│   └── metadata-drafts.mjs          # proposes description/tags from the text
├── index.html                       # the shell the prerender fills per route
├── package.json, package-lock.json
├── vite.config.ts                   # React plugin, base path, content manifest, PWA, prerender helpers
├── AGENTS.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md, ROADMAP.md, README.md
└── LICENSE                          # GPL-3.0
```

Directories are created when the implementation that needs them begins; planned paths drawn from the roadmap are
not authorization to add empty folders.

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

| File                                                                                                                                         | Contents                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| [`ROADMAP.md`](ROADMAP.md)                                                                                                                   | **Authoritative** design document: vision, phases 0–20 and 23–33, milestones, validation matrix, repository rules.                              |
| [`README.md`](README.md)                                                                                                                     | This file: purpose, quick start, using it for your own tutorial site, where to edit the site's own text, contribution guide, bootstrap history. |
| [`CONTRIBUTING.md`](CONTRIBUTING.md)                                                                                                         | The short version for new contributors: setup, what to work on, branch/commit conventions, review expectations.                                 |
| [`AGENTS.md`](AGENTS.md)                                                                                                                     | Rules for AI agents and human contributors: commands, architecture invariants, forbidden operations, commit style.                              |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)                                                                                                   | Contributor Covenant 2.1, and how to report unacceptable behavior privately.                                                                    |
| [`SECURITY.md`](SECURITY.md)                                                                                                                 | How to report a vulnerability privately, and what is in and out of scope.                                                                       |
| [`docs/architecture/`](docs/architecture/README.md)                                                                                          | Decision records: _why_ the project is built this way, plus the list of open decisions.                                                         |
| [`docs/architecture/0001-test-runner-and-test-layout.md`](docs/architecture/0001-test-runner-and-test-layout.md)                             | Why Vitest, and where each kind of test lives.                                                                                                  |
| [`docs/architecture/0002-reference-material-lives-outside-the-repo.md`](docs/architecture/0002-reference-material-lives-outside-the-repo.md) | Why third-party projects are not vendored here, and how to keep a local reference copy.                                                         |
| [`docs/architecture/0003-sanitization-policy.md`](docs/architecture/0003-sanitization-policy.md)                                             | The layered sanitization policy: no raw HTML, an unconditional sanitization stage, and an explicit URL policy.                                  |
| [`docs/architecture/0004-editor-out-of-scope.md`](docs/architecture/0004-editor-out-of-scope.md)                                             | Why the Markdown editor ambition was withdrawn, and what that changes.                                                                          |
| [`docs/architecture/0005-phase-2-security-policy.md`](docs/architecture/0005-phase-2-security-policy.md)                                     | The explicit element, attribute and URL-scheme lists, and the reviews behind them.                                                              |
| [`docs/continuing-development.md`](docs/continuing-development.md)                                                                           | Ready-to-paste prompt for handing the project to an AI agent, and why it is written that way.                                                   |
| [`docs/publishing-a-new-entry/README.md`](docs/publishing-a-new-entry/README.md)                                                             | Step-by-step guide to adding a new entry — cover, images, metadata, English translation — and publishing it on GitHub Pages.                    |
| [`docs/publishing-a-new-entry/README.es.md`](docs/publishing-a-new-entry/README.es.md)                                                       | Spanish version of the publishing guide.                                                                                                        |
| [`docs/references.md`](docs/references.md)                                                                                                   | What to read in each study project, the pinned revision, what was verified and what is still unread.                                            |
| [`tests/fixtures/Golden-Test-Document.md`](tests/fixtures/Golden-Test-Document.md)                                                           | Rendering specification and regression fixture.                                                                                                 |
| [`tests/assets/README.md`](tests/assets/README.md)                                                                                           | Fixture asset inventory and how to regenerate `example.png`.                                                                                    |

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
