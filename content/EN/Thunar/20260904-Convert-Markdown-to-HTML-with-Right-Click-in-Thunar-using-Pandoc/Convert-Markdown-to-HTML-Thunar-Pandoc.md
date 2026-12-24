---
description: "If we use Thunar as a file manager and work frequently with Markdown documents, we can create a Custom Action that…"
tags:
  - debian
  - ubuntu
  - mx-linux
  - av-linux
alternate: ES/Thunar/20260904-Convertir-Markdown-(.md)-a-HTML-con-clic-derecho-en-Thunar-con-Pandoc/md-a-html-Thunar
---
# How to convert Markdown (.md) to HTML with right-click in Thunar using Pandoc

![](images/Portada.webp)

If we use **Thunar** as a file manager and work frequently with Markdown documents, we can create a **Custom Action** that lets you convert a `.md` file to `.html` simply by right-clicking on it.

To perform the conversion we will use **Pandoc**, but we will not have to open a terminal or type the command manually each time.

After configuring this action we will be able to do:

**Right-click on a `.md` file → Convert Markdown to HTML**

For example:

```text
Mi tutorial.md
```

will automatically become:

```text
Mi tutorial.html
```

The HTML file will be saved in the **same directory where the original Markdown is located**.

---

## 1. Requirements

We need to have installed:

* **Thunar**
* **Pandoc**

Thunar will be the file manager from which we run the conversion, while Pandoc will be in charge of converting Markdown to HTML.

### Install Pandoc

On Debian, Ubuntu, MX Linux, AV Linux, and other derivative distributions we can install Pandoc with:

```bash
sudo apt install pandoc
```

We can check that it is correctly installed with:

```bash
pandoc --version
```

If the Pandoc version information appears, we can continue.

---

## 2. Open Thunar's Custom Actions

We open **Thunar** and go to the menu:

**Edit → Configure Custom Actions...**

A window will open from which we can manage the actions that appear when right-clicking on files and directories.

We press the button:

**+**

to create a new custom action.

---

## 3. Create the "Convert Markdown to HTML" action

In the **Basic** tab we can configure the action as follows.

### Name

```text
Convert Markdown to HTML
```

### Description

```text
Convert Markdown file to HTML using Pandoc
```

### Command

This is the important command:

```bash
f=%f; pandoc "$f" -o "$(dirname "$f")/$(basename "$f" .md).html"
```

We can also select an icon related to documents, HTML, Markdown, or file conversion.

---

## 4. Configure the Appearance Conditions

Now we go into the tab:

**Appearance Conditions**

In **File Pattern** we type:

```text
*.md
```

And we check:

```text
[x] Text files
[x] Other files
```

This configuration is important.

In some installations, Markdown `.md` files are identified by the system as text files. For example, when running:

```bash
file --mime-type archivo.md
```

we can get:

```text
archivo.md: text/plain
```

For this reason we must enable **Text files**.

In our configuration we leave enabled:

```text
[x] Text files
[x] Other files
```

That way the action appears correctly when right-clicking on a `.md` file.

We save the action.

---

## 5. Convert a Markdown file to HTML

Now we look for any Markdown document with Thunar.

For example:

```text
Mi tutorial de Linux.md
```

We **right-click directly on the file**.

In the context menu our new option will appear:

**Convert Markdown to HTML**

We click on it.

Pandoc will perform the conversion automatically and in the same directory the following will appear:

```text
Mi tutorial de Linux.html
```

Therefore we will have:

```text
Mi tutorial de Linux.md
Mi tutorial de Linux.html
```

There is no need to open a terminal.

---

## 6. What Pandoc command are we running?

Normally, from a terminal we could convert a Markdown file by writing:

```bash
pandoc archivo.md -o archivo.html
```

Thunar's Custom Action automates this procedure.

Our complete command is:

```bash
f=%f; pandoc "$f" -o "$(dirname "$f")/$(basename "$f" .md).html"
```

Let's analyze it.

### `%f`

Thunar provides several special parameters for its Custom Actions.

In our case we use:

```text
%f
```

which represents the file we right-clicked on.

First we save that file in a variable:

```bash
f=%f
```

Then we can use:

```bash
"$f"
```

to refer to the file.

This is especially important when we have names containing spaces, for example:

```text
Cómo configurar Thunar en Linux.md
```

---

## 7. Conversion with Pandoc

This part runs Pandoc:

```bash
pandoc "$f"
```

It is equivalent to manually running something like:

```bash
pandoc "Cómo configurar Thunar en Linux.md"
```

Then we need to tell it where to save the result through:

```text
-o
```

which means output file.

---

## 8. Keep the HTML file in the same folder

We use:

```bash
dirname "$f"
```

to get the directory where the Markdown is stored.

If our file were in:

```text
/home/usuario/Documentos/Tutoriales/tutorial.md
```

`dirname` lets us get:

```text
/home/usuario/Documentos/Tutoriales
```

That way we can ensure the HTML is created in that same location.

---

## 9. Automatically change `.md` to `.html`

This part:

```bash
basename "$f" .md
```

gets the file name removing the `.md` extension.

For example:

```text
Tutorial Thunar.md
```

temporarily becomes:

```text
Tutorial Thunar
```

Then we add:

```text
.html
```

so the final result will be:

```text
Tutorial Thunar.html
```

Thus, the command:

```bash
f=%f; pandoc "$f" -o "$(dirname "$f")/$(basename "$f" .md).html"
```

automates the whole process.

---

## 10. Important: we are not using `--standalone`

We might come across Pandoc examples that use:

```bash
pandoc --standalone archivo.md -o archivo.html
```

or:

```bash
pandoc -s archivo.md -o archivo.html
```

In this tutorial **we do not use `--standalone`**.

The reason is that `--standalone` makes Pandoc generate a complete HTML document, adding a structure similar to:

```html
<!DOCTYPE html>
<html>
<head>
    ...
</head>
<body>
    ...
</body>
</html>
```

Instead, we want the same behavior we get by running:

```bash
pandoc archivo.md -o archivo.html
```

That is, directly converting the Markdown content to HTML without asking Pandoc to generate the whole structure of a standalone HTML document.

This can be especially practical when the generated HTML is later going to be copied into a web editor, a CMS, or a blog entry.

---

## 11. Final configuration

Our Thunar Custom Action ends up like this:

### "Basic" tab

**Name:**

```text
Convert Markdown to HTML
```

**Description:**

```text
Convert Markdown file to HTML using Pandoc
```

**Command:**

```bash
f=%f; pandoc "$f" -o "$(dirname "$f")/$(basename "$f" .md).html"
```

### "Appearance Conditions" tab

**File Pattern:**

```text
*.md
```

We enable:

```text
[x] Text files
[x] Other files
```

---

## Result

From now on we can use Thunar as a small graphical interface for Pandoc.

Instead of opening a terminal and typing each time:

```bash
pandoc "Mi documento.md" -o "Mi documento.html"
```

we simply do:

**Right-click on `Mi documento.md` → Convert Markdown to HTML**

and automatically we will have:

```text
Mi documento.md
Mi documento.html
```

in the same directory.

This is one of the advantages of **Thunar's Custom Actions**: we can integrate command-line tools directly into our file manager and use them from the context menu.

## Official documentation

To learn more about Thunar's Custom Actions we can consult the official documentation of the Xfce project:

[https://docs.xfce.org/xfce/thunar/custom-actions](https://docs.xfce.org/xfce/thunar/custom-actions)

We can also consult the official Pandoc documentation to learn about all the available conversion formats and options:

[https://pandoc.org/](https://pandoc.org/)
