---
description: "This tutorial explains how to convert Markdown files ( ) into PDF documents directly from the terminal, both on a desktop Linux (tested on…"
tags:
  - markdown
  - pdf
  - pandoc
  - weasyprint
  - termux
alternate: ES/PDF/20260916-Convertir-.md-a-.PDF-con-Weasyprint/weasyprint-convertir-md-a-pdf
---
# Convert Markdown to PDF with Pandoc and WeasyPrint on Linux and Termux

![](images/Portada.webp)

## Introduction

This tutorial explains how to convert Markdown files (`.md`) into PDF documents directly from the terminal, both on a **desktop Linux (tested on a Debian 13-based distribution)** and on an **Android phone with Termux**.

The key idea is this:

```text
Markdown file
      ↓
    Pandoc
      ↓
   HTML + CSS
      ↓
 WeasyPrint
      ↓
 PDF file
```

Pandoc understands the content and structure of Markdown: headings, tables, lists, links, and images. WeasyPrint is responsible for drawing that content and producing the PDF, with the help of Pango for typesetting the text.

This procedure was tested with Pandoc 3.1.11.1 and WeasyPrint 62.3 on Linux, and with Pandoc 3.9 and WeasyPrint 69.0 on Termux.

## 1. Requirements

Four components are needed:

- **Linux (Debian and derivatives) or Termux:** the system where everything runs.
- **Pandoc:** transforms Markdown into an intermediate document.
- **WeasyPrint:** generates the PDF by drawing the content.
- **Pango:** system library that WeasyPrint uses to typeset and draw the text.

WeasyPrint is an HTML and CSS engine aimed at paginated documents. Its official documentation states that Python ≥ 3.10 and Pango ≥ 1.44 are among its dependencies. [WeasyPrint official documentation](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html).

## 2. Installation

Installation changes depending on the system. Two paths are shown: the **easy path** uses the system's own `weasyprint` package (it only exists on Linux) and does not require installing Pango by hand, because its dependencies are resolved automatically; the **alternative path** installs WeasyPrint with `pip`, and in that case Pango does have to be installed explicitly.

The conversion commands in the following sections are identical on Linux and Termux; only the installation changes.

### 2.1 Linux (Debian and derivatives)

**Easy path: WeasyPrint as a system package.** On Debian ≥ 11, Ubuntu ≥ 20.04, and derivatives the `weasyprint` package exists:

```sh
sudo apt install pandoc weasyprint
```

With this method it is not necessary to install Pango manually: `apt` automatically installs the Pango libraries that WeasyPrint needs (such as `libpango-1.0-0` and `libpangoft2-1.0-0`), along with Python 3 and all its Python dependencies.

**Alternative path: WeasyPrint with pip.** If you prefer a newer version than the repository's, or you work inside a Python virtual environment, you must first install Python, pip, and an auxiliary HarfBuzz library that WeasyPrint uses for fonts:

```sh
sudo apt install python3 python3-pip libharfbuzz-subset0
```

On Ubuntu 24.04 and later that last package may be called `libharfbuzz-subset0t64`; if `apt` does not find one, try the other.

**The Pango libraries are installed separately**, for two reasons: their exact names vary between Debian and Ubuntu versions (`t64` suffix), and it is very likely that they are **already installed** as dependencies of other programs, without you noticing. It is best to check first:

```sh
dpkg -l | grep pango
```

If `libpango-1.0-0` and `libpangoft2-1.0-0` (or their `t64` variants) appear in the output, they are already there. If not, install them with wildcards, which select the correct variant regardless of the version number or suffix:

```sh
sudo apt install libpango-1.*-* libpangoft2-1.*-*
```

`apt` reports what each wildcard selected. For example, on Debian 13:

```text
Nota, seleccionando «libpango-1.0-0» para el global «libpango-1.*-*»
Nota, seleccionando «libpango-1.0-0t64» para el global «libpango-1.*-*»
Nota, seleccionando «libpangoft2-1.0-0» para el global «libpangoft2-1.*-*»
libpango-1.0-0 ya está en su versión más reciente (1.56.3-1).
fijado libpango-1.0-0 como instalado manualmente.
libpangoft2-1.0-0 ya está en su versión más reciente (1.56.3-1).
fijado libpangoft2-1.0-0 como instalado manualmente.
```

"Marked as manually installed" means that, even if they were dependencies of other programs, the system now keeps them installed even if whatever pulled them in is uninstalled.

They can also be located graphically with **Synaptic** (`sudo apt install synaptic`): searching for "pango" shows all related packages, and those already installed are distinguished because their checkbox appears checked.

Afterwards, install WeasyPrint directly on the system or inside a virtual environment:

```sh
python3 -m pip install weasyprint
```

or:

```sh
python3 -m venv venv
source venv/bin/activate
pip install weasyprint
weasyprint --info
```

**Note on Pango package names on Debian:** there is no package simply called `pango`. The library WeasyPrint loads is `libpango-1.0-0`. WeasyPrint also uses `libpangoft2-1.0-0` and `libharfbuzz-subset0` (the latter is needed starting with WeasyPrint 53). Other related packages that usually appear installed, such as `pango1.0-tools` (includes `pango-view`, useful for checking the version), `gir1.2-pango-1.0`, and `libpangoxft-1.0-0`, are optional: `apt` installs them only if some program needs them, although they commonly come already installed (the frequent case of `pango1.0-tools`, which can also be added by hand with `sudo apt install pango1.0-tools` to have `pango-view` available). The exact list for the `pip` path comes from the [WeasyPrint official documentation](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html).

**Note for Arch, Fedora, and other distributions:** there the library package **is indeed called `pango`** (Arch: `pacman -S pango`, with the Python package `python-weasyprint`; Fedora: `dnf install weasyprint` or `dnf install python-pip pango`), unlike Debian, where that name does not exist as such.

### 2.2 Termux (Android)

Update the package list and installed programs:

```sh
pkg update
pkg upgrade
```

On Termux, Pango **does** exist as a package called `pango` and is normally already installed; if not, it is installed along with the rest:

```sh
pkg install python pandoc pango
```

Termux does not offer WeasyPrint as a `pkg` package (unlike Debian, Arch, and Fedora), so it is installed with `pip`:

```sh
python3 -m pip install weasyprint
```

Using `python3 -m pip` helps ensure that the Python package is installed for the same Python version that is running.

`Pango` is the library that WeasyPrint uses to typeset and draw the text. Although `pip` installs WeasyPrint's Python package, Pango is a system library and must be installed with `pkg`.

## 3. Check the installation

Run:

```sh
pandoc --version
weasyprint --version
pango-view --version
```

Each command should show a version number. You can also check where each program is:

```sh
command -v pandoc
command -v weasyprint
```

`pango-view` comes in Debian's `pango1.0-tools` package (normally already installed; if not: `sudo apt install pango1.0-tools`) and in Termux's `pango` package; if it is not available, the `pandoc` and `weasyprint` versions are enough.

## 4. First conversion

Suppose there is a file called `informe.md`. To convert it:

```sh
pandoc informe.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --pdf-engine=weasyprint \
  -o informe.pdf
```

### What each option means

| Option                    | Function                                                                |
| ------------------------- | ----------------------------------------------------------------------- |
| `informe.md`              | Input Markdown file                                                     |
| `--standalone`            | Generates a complete HTML document before producing the PDF             |
| `--from=gfm`              | Reads Markdown with the GitHub Flavored Markdown variant, useful for tables |
| `--metadata lang=es`      | Indicates that the document language is Spanish                         |
| `--pdf-engine=weasyprint` | Tells Pandoc to use WeasyPrint as the PDF engine                        |
| `-o informe.pdf`          | Defines the name of the resulting file                                  |

The short form also works for many documents:

```sh
pandoc informe.md --pdf-engine=weasyprint -o informe.pdf
```

## 5. Convert several files automatically

To convert all the `.md` files in the current folder:

```sh
mkdir -p pdf

for archivo in ./*.md; do
  nombre=${archivo##*/}
  nombre=${nombre%.md}
  pandoc "$archivo" \
    --standalone \
    --from=gfm \
    --metadata lang=es \
    --pdf-engine=weasyprint \
    -o "pdf/$nombre.pdf" || exit 1
done
```

The PDFs will be left inside the `pdf` folder. The quotes around the variables are important because they allow processing names that contain spaces.

`|| exit 1` stops the process if any conversion fails, preventing an error from going unnoticed.

## 6. Combine several Markdown files into a single PDF

Pandoc accepts several input files and combines them in the order given:

```sh
pandoc \
  introduccion.md \
  capitulo-1.md \
  capitulo-2.md \
  conclusiones.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --toc \
  --pdf-engine=weasyprint \
  -o documento-completo.pdf
```

The `--toc` option adds a table of contents. The order of the names in the command determines the order of the sections in the PDF.

## 7. Improve the appearance with CSS

Since WeasyPrint works with HTML and CSS, you can control page size, margins, typography, tables, and colors.

Create a file `estilo-pdf.css` with content similar to this:

```css
@page {
  size: A4;
  margin: 2cm;

  @bottom-center {
    content: "Página " counter(page) " de " counter(pages);
    color: #666;
    font-size: 9pt;
  }
}

body {
  font-family: sans-serif;
  color: #222;
  font-size: 11pt;
  line-height: 1.45;
}

h1, h2, h3 {
  color: #174a70;
}

h1 {
  border-bottom: 2px solid #174a70;
  padding-bottom: 0.25em;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 1em 0;
  font-size: 9.5pt;
}

th, td {
  border: 1px solid #aaa;
  padding: 0.4em;
  vertical-align: top;
}

th {
  background: #eaf2f8;
}

tr {
  break-inside: avoid;
}

a {
  color: #125b91;
}

code {
  font-family: monospace;
  background: #f2f2f2;
}
```

Use the style during the conversion:

```sh
pandoc informe.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --css=estilo-pdf.css \
  --pdf-engine=weasyprint \
  -o informe.pdf
```

WeasyPrint also lets you pass style sheets directly through its `--stylesheet` option. [WeasyPrint command-line API](https://doc.courtbouillon.org/weasyprint/stable/api_reference.html#command-line-api).

### Code boxes with continuous highlighting (editor style)

With the previous style something curious happens: in multi-line code boxes, the gray background looks cut between each line, instead of forming a continuous box like in Markdown editors (Obsidian, Typora, VNote…).

The cause is this: Pandoc wraps each line of code in a `<span>` inside an inline `<code>` element, and WeasyPrint paints the background of inline elements line box by line box. If the background is applied to `code`, the highlight is cut at each line break.

The solution is to apply the background to the **block** containers that Pandoc generates (`div.sourceCode` and `pre`): those are painted in one piece. In practice, it is enough to replace the final `code { ... }` rule of the previous style with this block:

```css
/* The background goes on the BLOCK containers: it is painted in one
   piece, without cuts between lines. */
pre,
div.sourceCode {
    background-color: #f6f8fa;
    border: 1px solid #d0d7de;
    border-radius: 4px;
}

pre {
    margin: 1em 0;
    padding: 0.7em 1em;
    font-family: "DejaVu Sans Mono", "Liberation Mono", Menlo, Consolas, monospace;
    font-size: 9pt;
    line-height: 1.5;
    white-space: pre-wrap;        /* long lines wrap instead of overflowing the page */
    overflow-wrap: break-word;
}

div.sourceCode {
    margin: 1em 0;
    padding: 0;
}

/* When the pre is inside Pandoc's div, it must not repeat
   border, background, or margins: the div provides them. */
div.sourceCode pre {
    margin: 0;
    padding: 0.7em 1em;
    background-color: transparent;
    border: none;
}

/* Inline code: it is distinguished from the block with a smaller background. */
code {
    font-family: "DejaVu Sans Mono", "Liberation Mono", Menlo, Consolas, monospace;
    font-size: 0.88em;
    background-color: #eceff3;
    padding: 0.1em 0.3em;
    border-radius: 3px;
}

/* The code inside a box must NOT look like inline code. */
pre code,
div.sourceCode code {
    background-color: transparent;
    padding: 0;
    border-radius: 0;
    font-size: inherit;
}
```

With this, the code boxes have a continuous background, a rounded border, and long lines wrap instead of overflowing the page. Inline `code` keeps its own smaller background to remain distinguishable from normal text.

This design is available in full in the file `estilo-pdf-editor.css` (the rest of its rules are identical to `estilo-pdf.css`). It was tested by generating a PDF with `bash`, `sh`, and no-language blocks: the background appears continuous, without cuts between lines. It is used the same way as any style sheet:

```sh
pandoc informe.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --css=estilo-pdf-editor.css \
  --pdf-engine=weasyprint \
  -o informe.pdf
```

## 8. Images and paths

In Markdown, a local image can be included like this:

```md
![Descripción de la imagen](imagenes/grafico.png)
```

It is advisable to run Pandoc from the folder with respect to which those paths were written. For example:

```text
proyecto/
├── informe.md
└── imagenes/
    └── grafico.png
```

In that case:

```sh
cd proyecto
pandoc informe.md --pdf-engine=weasyprint -o informe.pdf
```

If an image does not appear, check that the name, capitalization, and extension match exactly.

## 9. Give access to Android storage (Termux only)

To work with files from the phone's shared folders it may be necessary to run once:

```sh
termux-setup-storage
```

Android will show a permission request. Afterwards paths such as these are usually available:

```text
~/storage/shared/
~/storage/downloads/
```

Example:

```sh
cd ~/storage/downloads
pandoc notas.md --pdf-engine=weasyprint -o notas.pdf
```

On desktop Linux this step does not exist: files are read and written directly on the normal file system.

## 10. Troubleshooting

### Error: `libpango-1.0-0 not found`

A message similar to this:

```text
OSError: cannot load library 'libpango-1.0-0'
```

means that WeasyPrint is installed as a Python package, but Pango is missing. Solution **on Termux**:

```sh
pkg install pango
```

Solution **on Linux (pip path)**:

```sh
sudo apt install libpango-1.*-* libpangoft2-1.*-*
```

If `libharfbuzz-subset0` (or its variant `libharfbuzz-subset0t64`) is also missing, add it to the same command. The wildcards and the prior check with `dpkg -l | grep pango` are explained in section 2.1.

With the easy Linux path (`apt install weasyprint`) this error should not appear, because `apt` resolves Pango dependencies automatically.

Afterwards, check:

```sh
weasyprint --version
```

This was exactly the problem encountered during the conversion of the sample reports on Termux.

### Error: `weasyprint not found`

Install it with the method corresponding to the system:

```sh
# Linux (easy path)
sudo apt install weasyprint

# Linux (pip path) or Termux
python3 -m pip install weasyprint
```

If it was installed inside a virtual environment, activate it first:

```sh
. .venv/bin/activate
```

### Error: `pandoc not found`

```sh
# Linux
sudo apt install pandoc

# Termux
pkg install pandoc
```

### CSS warnings appear

WeasyPrint may show messages such as:

```text
WARNING: Ignored ... unknown property
```

Many warnings simply indicate that a CSS property specific to browsers is not used when printing. If the command finishes correctly and generates the PDF, they are normally not fatal errors. WeasyPrint's documentation confirms that many warnings about unsupported properties do not prevent producing the document. [WeasyPrint logging and warnings](https://doc.courtbouillon.org/weasyprint/v53.4/first_steps.html#logging).

### The PDF has tables that are too wide

You can reduce the font size of tables in CSS:

```css
table {
  font-size: 8.5pt;
}

th, td {
  overflow-wrap: anywhere;
}
```

It is also advisable to shorten long texts or split a large table into several small ones.

### Incorrect Spanish characters

Save the Markdown and CSS with UTF-8 encoding and use:

```sh
--metadata lang=es
```

A font that contains the necessary characters must also be installed. Normal Android fonts usually cover accents, `ñ`, and opening punctuation marks; on Linux, the `fonts-dejavu` or `fonts-liberation` packages cover Spanish completely.

## 11. Verify the result

Check that the file exists:

```sh
ls -lh informe.pdf
```

Check its type:

```sh
file informe.pdf
```

The output should contain something similar to:

```text
informe.pdf: PDF document, version 1.7
```

Open it from the terminal:

```sh
# Termux: opens it in an Android application
termux-open informe.pdf

# Linux: opens it in the desktop PDF viewer
xdg-open informe.pdf
```

## 12. Recommended command

For most reports in Spanish with tables, this is a good starting point (identical on Linux and Termux):

```sh
pandoc informe.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --css=estilo-pdf.css \
  --pdf-engine=weasyprint \
  -o informe.pdf
```

If `estilo-pdf-editor.css` (section 7) is used instead of `estilo-pdf.css`, the code boxes have continuous editor-style highlighting.

Without a custom style sheet:

```sh
pandoc informe.md \
  --standalone \
  --from=gfm \
  --metadata lang=es \
  --pdf-engine=weasyprint \
  -o informe.pdf
```

## 13. Quick summary

Installation:

```sh
# Linux (Debian and derivatives)
sudo apt install pandoc weasyprint

# Termux
pkg install python pandoc pango
python3 -m pip install weasyprint
```

Verification:

```sh
pandoc --version
weasyprint --version
```

Conversion:

```sh
pandoc archivo.md --pdf-engine=weasyprint -o archivo.pdf
```

The most important distinction is this: **Pandoc interprets and transforms the document; WeasyPrint, with the help of Pango, renders it graphically and creates the PDF.**

## Official sources

- [Pandoc Manual](https://pandoc.org/MANUAL.html)
- [WeasyPrint Documentation](https://doc.courtbouillon.org/weasyprint/stable/)
- [WeasyPrint first steps and installation](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html)
- [Termux package management](https://github.com/termux/termux-packages/wiki/package-management)
