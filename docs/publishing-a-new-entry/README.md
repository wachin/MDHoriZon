# Publishing a new entry in MDHoriZon

**English** · [Español](README.es.md)

This guide explains, step by step, how to add a new tutorial to MDHoriZon and publish it on GitHub
Pages: where its files go, how to prepare the cover and the other images, which metadata to write, how
to add the English translation, and the commands to run from the terminal to check and publish it.

The site is published at **<https://wachin.github.io/MDHoriZon/>**. The examples use this repository
(`~/AndroidD1/MDHoriZon`); change the path to the one where you cloned it.

## The shape of an entry

Every article lives in two places: one folder under `content/ES/` and its English version under
`content/EN/`. Each folder holds the Markdown file and an `images/` folder with its pictures.

```text
content/
├── ES/
│   └── OpenLP/                              ← programme (the topic or application)
│       └── 20261229-atajos-de-teclado/      ← date folder: starts with YYYYMMDD
│           ├── atajos-de-teclado.md         ← the article
│           └── images/
│               ├── portada.webp             ← the cover (the article's first image)
│               └── paso-1.webp
└── EN/
    └── OpenLP/
        └── 20261229-keyboard-shortcuts/
            ├── keyboard-shortcuts.md        ← the English translation
            └── images/
                ├── portada.webp
                └── paso-1.webp
```

| Part                          | What it is                                                                                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ES/` and `EN/`               | The language. `ES` publishes under `/es/…`; `EN` under `/en/…`. Each language has its own home, search and tag cloud.                                                      |
| `OpenLP/`                     | The **programme**: the application or topic. It is shown before the date on the cards (for example «OpenLP · 29 de diciembre de 2026») and groups the article.             |
| `20261229-atajos-de-teclado/` | The **date folder**. Its name must begin with eight digits `YYYYMMDD` that form a real date; what follows is free. That date is shown on the card and sorts the home page. |
| `atajos-de-teclado.md`        | The article itself. A folder holds one `.md` file; its name is part of the URL.                                                                                            |
| `images/`                     | The article's images, beside the `.md` file, referenced with relative paths such as `images/paso-1.webp`.                                                                  |

The **URL** comes from the path: `content/ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado.md`
becomes `/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/`. Every segment is slugified
(lowercase, accents removed, spaces and symbols turned into `-`). Renaming a folder or a file changes the
URL and there are no redirects, so choose the names with care.

The **title** is the first `# Heading` in the Markdown; it is what the page and the browser tab show.
Use `##` and below for the rest of the headings.

## Step 1 — Choose the programme and the date folder

### Programme: reuse a theme or create a new one

A programme is simply a folder directly under the language folder. Reuse an existing one when the
tutorial belongs to it; see the current list with:

```bash
ls content/ES
ls content/EN
```

If the topic is new, create the folder — no code or configuration has to be edited. Keep programme
names short and stable, because they appear on every card and in every article URL.

The English programme does not have to have the same name as the Spanish one: the `alternate` link joins
the two entries. Some existing pairs are:

| Spanish (`content/ES/`)   | English (`content/EN/`)   |
| ------------------------- | ------------------------- |
| `Varios`                  | `Miscellaneous`           |
| `Inteligencia-Artificial` | `Artificial-Intelligence` |
| `Gimp`                    | `GIMP`                    |
| `Fuentes`                 | `Fonts`                   |
| `Iconos`                  | `Icons`                   |
| `Tema-de-iconos`          | `Icon-Theme`              |
| `Teclado`                 | `Keyboard`                |
| `Google Chrome`           | `Google-Chrome`           |
| `JDwonloader`             | `JDownloader`             |
| `Linux-junto-a-Windows`   | `Linux-next-to-Windows`   |

When the theme is new, using the same name in both languages (for example `OpenLP`, `Kdenlive`,
`GCompris`) is the easiest choice.

### Date folder: start with the date

Create a folder inside the programme whose name begins with the publication date as `YYYYMMDD`:

- `20261229-atajos-de-teclado` → 29 December 2026.
- What follows the eight digits is free: a short topic, `.2-…`, `_…`, etc., as in `20260414.2-instalar-…`.
- The eight digits must be a real calendar date. If they are not, the entry is stored without a date
  and a warning is reported.
- The date is shown on the card and orders the home page (newest first). It does not need to be written
  again in the frontmatter.

### File name: short and descriptive

Use one `.md` file per entry folder. For Spanish, a short Spanish name; for English, an English name:

- `atajos-de-teclado.md` → the last URL segment is `atajos-de-teclado`.
- `keyboard-shortcuts.md` → the last URL segment is `keyboard-shortcuts`.

Both the folder's text after the date and the file name can be different in each language; what joins
them is the `alternate` metadata (Step 3). Keeping the same **date folder name** in both languages is
also fine and common.

## Step 2 — Create the folders, the images and the Markdown

From the repository root:

```bash
mkdir -p "content/ES/OpenLP/20261229-atajos-de-teclado/images"
mkdir -p "content/EN/OpenLP/20261229-keyboard-shortcuts/images"
```

Then create the two Markdown files and copy the images into the `images/` folder of each language. The
English folder needs its own copy of the images, with the same file names, because the Markdown
references are relative to the article's folder.

### Images: the cover and the illustrations

- Put the images in `images/` beside the `.md` file and link them with a **relative** path:

  ```markdown
  ![Portada: atajos de teclado en OpenLP](images/portada.webp)
  ```

- **The cover is the first image — or the first video link — in the article.** Put the cover image at the
  top of the article, right after the title or the first paragraph, so the card shows it. `alt` text is
  not required for an image to be the cover, but it is good practice for accessibility.
- If an article has **no image and no video**, the card uses the default cover
  [`public/images/default-cover.webp`](../../public/images/default-cover.webp). Replace that file to
  change it for every entry without media.
- **Prefer WebP** for the pictures: same quality in fewer bytes. To convert the images already in
  `content/` from JPG/PNG to WebP and update their Markdown references (it needs ImageMagick):

  ```bash
  node tools/images-to-webp.mjs --dry-run   # see what it would change
  node tools/images-to-webp.mjs             # convert and rewrite the references
  ```

  Saving the images as WebP from your editor works too; `.webp` and `.svg` files are left alone by the
  tool.

- Do **not** paste raw HTML such as `<img>` or `<iframe>`: raw HTML in the Markdown is not rendered (it
  is the engine's security boundary). Use Markdown images and links instead. A YouTube link on its own
  line is supported (the page shows its thumbnail and plays it on click), and it also works as a cover.

### Writing the Markdown

Start with the title as a level-one heading, then the introduction and the steps:

```markdown
# Atajos de teclado en OpenLP

![Portada: atajos de teclado en OpenLP](images/portada.webp)

OpenLP tiene atajos de teclado que ahorran tiempo durante un culto o una presentación.

## Los atajos más útiles

| Tecla     | Acción                           |
| --------- | -------------------------------- |
| `F5`      | Iniciar la presentación          |
| `Espacio` | Pasar a la siguiente diapositiva |
| `Esc`     | Salir de la presentación         |

![Captura de la lista de canciones](images/paso-1.webp)

Si el tutorial viene de otra parte, puedes anotar la fuente con `**Fuente:**` y el enlace.
```

Markdown features you can use: GitHub Flavored Markdown (lists, tables, blockquotes, task lists,
autolinks), fenced code blocks with syntax highlighting and a copy button, maths with KaTeX (`$…$` and
`$$…$$`) and Mermaid diagrams (` ```mermaid `). The
[Golden Test Document](../../tests/fixtures/Golden-Test-Document.md) shows every supported construct.

## Step 3 — Add the metadata (frontmatter)

The metadata is a small block between two `---` lines at the very top of the `.md` file. Put it on
**both** language versions.

### Spanish file

```markdown
---
description: 'Atajos de teclado de OpenLP para proyectar, cambiar de diapositiva y manejar la lista de canciones sin usar el ratón.'
tags:
  - openlp
  - atajos de teclado
  - presentaciones
alternate: EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts
---

# Atajos de teclado en OpenLP

![Portada: atajos de teclado en OpenLP](images/portada.webp)

OpenLP tiene atajos de teclado que ahorran tiempo durante un culto o una presentación.
```

### English file

```markdown
---
description: 'OpenLP keyboard shortcuts for projecting, changing slides and managing the song list without using the mouse.'
tags:
  - openlp
  - keyboard shortcuts
  - presentations
alternate: ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado
---

# Keyboard shortcuts in OpenLP

![Cover: OpenLP keyboard shortcuts](images/portada.webp)

OpenLP has keyboard shortcuts that save time during a service or a presentation.
```

### Fields

| Field         | Value            | What it does                                                                                                                                                                                                                    |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description` | text             | One-line summary shown on the cards, in search results and as the page's `<meta name="description">`. It is **not** repeated at the top of the article. Keep it to about 150 characters and quote it if it contains `:` or `#`. |
| `tags`        | list of texts    | Labels for the tag cloud, the tag lists and search. Use 2 to 5 lowercase, concrete tags taken from the title and content; multi-word tags are fine (`- atajos de teclado`).                                                     |
| `alternate`   | text             | The **id** of the same article in the other language: its path inside `content/` without `.md`, starting with `EN/` or `ES/`. Set it on **both** sides so the ES \| EN selector and the `hreflang` links point at each other.   |
| `title`       | text             | Optional. Overrides the title taken from the first `#` heading.                                                                                                                                                                 |
| `date`        | `YYYY-MM-DD`     | Optional. Overrides the date taken from the date folder; if both exist and differ, a warning is reported and the frontmatter wins.                                                                                              |
| `order`       | number           | Optional. Manual position in an index, lower first; the home page still lists newest first by date.                                                                                                                             |
| `draft`       | `true` / `false` | Optional. `true` keeps the article out of the site (home, search, tags and built pages); useful for work in progress.                                                                                                           |

- There is **no `tag:`** (singular) and no `category:`: the programme is the folder and the labels are
  `tags`. Unknown fields are ignored with a warning, which the tests and the build report.
- `description`, `tags` and `alternate` are the three fields that make the entry work well in the site;
  technically they are optional, but every new entry should include them.
- The `alternate` value is the other file's **id**: `content/` + that value + `.md` must exist. In the
  example, `EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts` means
  `content/EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts.md`.
- If the article has **no translation yet**, omit `alternate` in the Spanish file; the ES \| EN selector
  then goes to the English home. Never point it at a file that does not exist.

## Step 4 — Translate the entry into English

Repeat the same steps under `content/EN/`:

1. Create the English programme folder and the date folder, for example
   `content/EN/OpenLP/20261229-keyboard-shortcuts/`.
2. Copy the `images/` folder from the Spanish entry, keeping the same file names, so the image
   references keep working.
3. Write `keyboard-shortcuts.md` as a complete, faithful translation:
   - translate the title, the paragraphs, the lists, the tables and the image `alt` texts;
   - keep code, commands, file paths, URLs, program names and image references (`images/…`) unchanged;
   - translate `**Fuente:**` as `**Source:**` with the same URL (if you use it);
   - do not summarise or leave sections out; the English version should have the same structure
     (same number of headings, images and code blocks).
4. Write the English frontmatter: English `description`, English `tags`, and
   `alternate: ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado` (the Spanish file's id, without
   `.md`).
5. Make sure the Spanish frontmatter points to the English file:
   `alternate: EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts`. Both point at each other.

If you later change the date folder or the file name in one language, update `alternate` in the other
one; otherwise the selector and the `hreflang` links will break.

If you publish the Spanish entry first and translate it later, the article is already valid: omit
`alternate` for now and add it, on both sides, when the English file exists.

## Step 5 — Preview locally

```bash
npm run dev
```

The command prints a local URL, usually <http://localhost:5173/>. Open the new entry in both languages:

- Spanish: `http://localhost:5173/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/`
- English: `http://localhost:5173/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/`

Check:

- the home page shows a card with the **programme · date**, the **cover** and the title;
- the article shows the title, the tags and the images (any broken image is a path problem);
- the **ES | EN** selector in the header opens the other language's article;
- clicking a tag opens the tag list, and the tag appears in the cloud;
- the layout works on a narrow window (mobile) and in the other colour scheme;
- a `draft: true` entry does not appear.

## Step 6 — Run the checks and build

Run these commands before publishing. They are the same checks CI runs:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

- `format:check` checks the code and documentation with Prettier. `content/` is deliberately excluded:
  Prettier must never rewrite the articles. If a code or documentation file fails, `npm run format`
  fixes it.
- `lint` and `typecheck` check the application code.
- `npm test` indexes the whole real library: invalid content makes it fail, and warnings (unknown
  frontmatter field, a date folder that is not a date, a broken image…) are reported. With the current
  library (about a thousand documents) it takes a couple of minutes.
- `npm run build` builds the production site into `dist/`, prerenders one HTML page per article and
  writes `sitemap.xml` and `robots.txt`; it also reports content warnings.
- `npm run preview` serves that build; it prints the URL (usually
  <http://localhost:4173/MDHoriZon/>). Open the new article there and check the language link and the
  `hreflang` of the built page.

Do not publish if any of these commands fails.

## Step 7 — Commit and publish

```bash
cd /home/wachin/AndroidD1/MDHoriZon
git status
git add content/ES content/EN
git commit -m "content: add tutorial on OpenLP keyboard shortcuts"
git push origin main
```

- Look at `git status` first: stage only what belongs to the entry (and the docs or code you changed, if
  any). `dist/`, `dist-ssr/`, `.cache/` and `8vo/` are ignored by git; do not force-add them.
- Pushing to `main` starts two workflows in `.github/workflows/`:
  - **CI**: formatting, lint, types, tests and build;
  - **Deploy to GitHub Pages**: builds and publishes `dist/`.
- Follow them from the terminal (GitHub CLI) or from the repository's **Actions** tab:

  ```bash
  gh run list --limit 5
  gh run watch <run-id> --exit-status
  ```

  Wait until both are green. If CI fails, fix the reported problem, commit and push again.

- GitHub Pages must be configured once with **Settings → Pages → Build and deployment → Source: GitHub
  Actions**. This repository already is; if you forked it, follow README section 7
  ([Publish it on GitHub Pages](../../README.md#7-publish-it-on-github-pages)). The workflow takes the
  base path and site origin from GitHub Pages, so no configuration has to be edited.

## Step 8 — Verify the published entry

Once **Deploy to GitHub Pages** has finished (and after a short propagation time), open:

- Spanish: <https://wachin.github.io/MDHoriZon/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/>
- English: <https://wachin.github.io/MDHoriZon/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/>

You can check the status from the terminal:

```bash
curl -sI https://wachin.github.io/MDHoriZon/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/ | head -1
curl -sI https://wachin.github.io/MDHoriZon/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/ | head -1
```

Both should answer `HTTP/2 200`. Also check that the home page lists the entry, that the ES | EN selector
and the page's `hreflang` links point at each other, and that the images load. The new URLs appear in
`sitemap.xml` automatically. If you had the site open before, reload it: the installed service worker may
serve the previous version for a moment.

If you publish from a fork, use your own URL (`https://<your-user>.github.io/<your-repository>/…`) instead
of `wachin.github.io/MDHoriZon`.

## Checklist before publishing

- [ ] The Spanish programme folder exists (`content/ES/<Programme>/`), or a new theme folder was created.
- [ ] The entry folder's name starts with a real date (`YYYYMMDD`); there is one `.md` file in it.
- [ ] The cover image is the first image in the article (or the article uses the default cover on purpose).
- [ ] All images are inside `images/` and referenced with relative paths.
- [ ] The Spanish frontmatter has `description`, `tags` and `alternate` (if the translation exists).
- [ ] The English folder exists with the translated `.md`, its own copy of `images/` and the English
      frontmatter (`description`, `tags`, `alternate` pointing back to Spanish).
- [ ] Both `alternate` values match the real paths, without `.md`.
- [ ] `npm run dev` shows the card, the article, the images, the tags and the ES | EN selector correctly.
- [ ] `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass.
- [ ] The commit is pushed to `main`; CI and Deploy to GitHub Pages are green.
- [ ] The live URLs answer 200 and link to each other with `hreflang`.

## Optional helpers

| Helper                                    | What it does                                                                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `node tools/images-to-webp.mjs --dry-run` | Shows which JPG/PNG images under `content/` would be converted to WebP (requires ImageMagick).                                                               |
| `node tools/images-to-webp.mjs`           | Converts them and rewrites the Markdown references. `.webp` and `.svg` are left alone.                                                                       |
| `node tools/metadata-drafts.mjs`          | Writes `docs/content-metadata.md`, a review index that shows every entry's frontmatter and drafts a `description` and `tags` for the entries that have none. |
| `node tools/metadata-drafts.mjs --apply`  | Writes those drafts into entries that have no frontmatter. It never overwrites existing metadata; review the result before committing.                       |
| `npm run format`                          | Formats code and documentation with Prettier. It never touches `content/`.                                                                                   |

## Common problems

| Symptom                                                      | Cause and fix                                                                                                                                                              |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The entry does not appear on the site                        | `draft: true`; the date folder does not start with a real date; the file is under the wrong language folder; the build/deploy has not finished.                            |
| The card shows the default cover                             | The article has no image or video link; add an image near the top (the first one is the cover).                                                                            |
| An image is broken                                           | The relative path does not match the file: check `images/`, the file name and its case. The English folder needs its own copy of `images/`.                                |
| The ES \| EN selector goes to the other language's home      | `alternate` is missing, has a typo, includes `.md`, or does not start with `EN/` / `ES/`; or the file it names does not exist.                                             |
| A warning says an unknown frontmatter field was ignored      | `tag:` instead of `tags:`, or `category:` (which does not exist). The programme is the folder; labels are `tags`.                                                          |
| The date is wrong or missing                                 | The folder name must begin with eight digits forming a real date; fix it, or set `date: YYYY-MM-DD` in the frontmatter (the frontmatter wins, and a mismatch is reported). |
| The URL changed after publishing                             | Renaming a folder or a file changes the URL; there are no redirects. Update `alternate` in the other language, or keep the old path if the entry was already shared.       |
| Raw HTML (`<img>`, `<iframe>`) appears as text or is missing | Raw HTML is not rendered. Use Markdown images and links; a YouTube link on its own line works.                                                                             |
| CI fails on formatting                                       | Run `npm run format` for code/documentation and commit the result. `content/` is excluded on purpose.                                                                      |
| `npm test` or `npm run build` takes long                     | The library has about a thousand documents; this is expected. The content checks index all of them.                                                                        |

## Related documentation

- [README: How the content is organised](../../README.md#3-how-the-content-is-organised), [Frontmatter](../../README.md#4-frontmatter-the-optional-metadata-at-the-top),
  [Images](../../README.md#5-images), [Markdown you can use](../../README.md#6-markdown-you-can-use) and
  [Publish it on GitHub Pages](../../README.md#7-publish-it-on-github-pages).
- [ADR 0009: the content model](../../docs/architecture/0009-content-model.md) — why identity comes
  from the folder tree and how dates, titles and covers are resolved.
- [ADR 0010: media and embeds](../../docs/architecture/0010-media-and-embeds.md) — how covers and video
  links behave.
- [ADR 0014: static HTML publishing](../../docs/architecture/0014-static-html-publishing.md) — what the
  build writes and how the site is published.
- [The Golden Test Document](../../tests/fixtures/Golden-Test-Document.md) — every Markdown construct the
  renderer supports.
